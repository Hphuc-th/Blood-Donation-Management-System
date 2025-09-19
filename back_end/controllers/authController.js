const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { AppDataSource } = require("../data-source");
const Account = require("../entities/Account.js");
const Donor = require("../entities/Donor.js");
const Hospital = require("../entities/Hospital.js");
const Organization = require("../entities/Organization.js");
const BloodBank = require("../entities/BloodBank.js");
const { otpStore } = require("../utils/otpStore.js");

// === Register ===

const register = async (req, res) => {
  const { userName, password, role, details = {} } = req.body;
  if (!userName || !password || !role) {
    return res.status(400).json({ message: "Thiếu userName/password/role" });
  }

  try {
    const manager = AppDataSource.manager;

    // helper sinh ID
    const genAccountID = async (role) => {
      let prefix = "";
      if (role === "donor") prefix = "dn";
      else if (role === "hospital") prefix = "hs";
      else if (role === "organization") prefix = "or";
      else if (role === "bloodbank") prefix = "bb"; // thống nhất "bloodbank"
      else prefix = "st";

      const startPos = prefix.length + 1;
      const rows = await manager.query(
        `SELECT MAX(CAST(SUBSTRING(accountID, ?) AS UNSIGNED)) AS maxNum
           FROM account
          WHERE accountID LIKE ?`,
        [startPos, `${prefix}%`]
      );
      const maxNum = rows?.[0]?.maxNum || 0;
      return `${prefix}${String(Number(maxNum) + 1).padStart(4, "0")}`;
    };

    const accountID = await genAccountID(role);
    const hashed = await bcrypt.hash(password, 10);

    const accountRepo = AppDataSource.getRepository(Account);
    const donorRepo = AppDataSource.getRepository(Donor);
    const hospRepo = AppDataSource.getRepository(Hospital);
    const orgRepo = AppDataSource.getRepository(Organization);
    const bankRepo = AppDataSource.getRepository(BloodBank);
    // const staffRepo = AppDataSource.getRepository(Staff);

    // 1) Tạo & lưu account
    const account = accountRepo.create({
      accountID,
      userName,
      passWord: hashed,
      email: details.email || null,
      role, // nếu entity Account.role là varchar(50) thì OK, nếu enum nhớ khớp giá trị
      status: "active",
    });
    await accountRepo.save(account);

    // 2) Theo role → tạo entity liên quan
    if (role === "donor") {
      const donor = donorRepo.create({
        account, // liên kết OneToOne
        name: details.name,
        cccd: details.cccd,
        dateOfBirth: details.dateOfBirth, // dạng 'YYYY-MM-DD' hoặc Date
        address: details.address,
        bloodType: details.bloodType,
        height: details.height,
        weight: details.weight,
        lastDonationDate: details.lastDonationDate,
        rhFactor: details.rhFactor,
        eligibility: details.eligibility,
      });
      await donorRepo.save(donor);
    } else if (role === "hospital") {
      const hospital = hospRepo.create({
        account,
        name: details.name,
        address: details.address,
        contactPerson: details.contactPerson,
        phone: details.phone,
      });
      await hospRepo.save(hospital);
    } else if (role === "organization") {
      const org = orgRepo.create({
        account,
        name: details.name,
        address: details.address,
        contactPerson: details.contactPerson,
        phone: details.phone,
      });
      await orgRepo.save(org);
    } else if (role === "bloodbank") {
      const bank = bankRepo.create({
        account,
        name: details.name,
        address: details.address,
        contactPerson: details.contactPerson,
        phone: details.phone,
      });
      await bankRepo.save(bank);
    }
    // else if (role === "staff") { ... }

    return res.status(201).json({ message: "Đăng ký thành công", accountID });
  } catch (err) {
    console.error("Lỗi khi đăng ký:", err);
    return res
      .status(500)
      .json({ message: "Lỗi máy chủ", detail: err.message });
  }
};

const login = async (req, res) => {
  const { userName, password } = req.body;

  if (!userName || !password) {
    return res.status(400).json({ message: "Thiếu userName hoặc password" });
  }

  try {
    // Tìm account theo userName
    const acc = await accountRepo().findOneBy({ userName });
    if (!acc) {
      return res.status(401).json({ message: "Tài khoản không tồn tại" });
    }

    // So sánh mật khẩu
    const ok = await bcrypt.compare(password, acc.passWord);
    if (!ok) {
      return res.status(401).json({ message: "Sai mật khẩu" });
    }

    // Tạo JWT
    const token = jwt.sign(
      { accountID: acc.accountID, role: acc.role },
      process.env.JWT_SECRET || "dev_secret",
      { expiresIn: "1h" }
    );

    return res.json({
      message: "Đăng nhập thành công",
      token,
      accountID: acc.accountID,
      role: acc.role,
    });
  } catch (err) {
    console.error("Lỗi khi đăng nhập:", err);
    return res
      .status(500)
      .json({ message: "Lỗi máy chủ", detail: err.message });
  }
};
const checkUsername = async (req, res) => {
  try {
    const { userName } = req.query; // GET ?userName=...
    if (!userName) {
      return res.status(400).json({ message: "Thiếu userName" });
    }
    const repo = AppDataSource.getRepository(Account);
    const existed = await repo.findOne({
      where: { userName: String(userName).trim() },
    });

    return res.json({ exists: !!existed });
  } catch (err) {
    console.error("Lỗi khi check username:", err);
    return res
      .status(500)
      .json({ message: "Lỗi máy chủ", detail: err.message });
  }
};

async function sendOtp(req, res) {
  try {
    const { email } = req.body || {};
    if (!email) return res.status(400).json({ message: "Thiếu email" });

    // Tạo mã 4 số
    const code = "" + Math.floor(1000 + Math.random() * 9000);
    const expiresAt = Date.now() + 1 * 60 * 1000; // 5 phút

    otpStore.set(email, { code, expiresAt });

    // Gửi email
    const transporter = req.app.locals.transporter;
    await transporter.sendMail({
      from: process.env.MAIL_FROM || "no-reply@example.com",
      to: email,
      subject: "Your verification code",
      text: `Your verification code is: ${code}. It expires in 1 minutes.`,
      html: `<p>Your verification code is: <b>${code}</b></p><p>It expires in 5 minutes.</p>`,
    });

    return res.json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Gửi mã thất bại" });
  }
}

// POST /api/verify-otp
// body: { email, code }
async function verifyOtp(req, res) {
  try {
    const { email, code } = req.body || {};
    if (!email || !code) {
      return res.status(400).json({ message: "Thiếu email hoặc code" });
    }

    const rec = otpStore.get(email);
    if (!rec) {
      return res
        .status(400)
        .json({ message: "Không tìm thấy mã cho email này" });
    }
    if (Date.now() > rec.expiresAt) {
      otpStore.delete(email);
      return res.status(400).json({ message: "Mã đã hết hạn" });
    }
    if (rec.code !== code) {
      return res.status(400).json({ message: "Mã không đúng" });
    }
    otpStore.delete(email);
    return res.json({ ok: true, message: "Xác minh thành công" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Xác minh thất bại" });
  }
}

module.exports = { register, login, checkUsername, sendOtp, verifyOtp };
