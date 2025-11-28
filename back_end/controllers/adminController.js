const { AppDataSource } = require("../data-source.js");
const Account = require("../entities/Account.js");
const Donor = require("../entities/Donor.js");
const BloodUnit = require("../entities/BloodUnit.js");
const Request = require("../entities/Request.js");
const Event = require("../entities/Event.js");
const Hospital = require("../entities/Hospital.js");
const Organization = require("../entities/Organization.js");
const { get } = require("../index.js");
const accountRepo = AppDataSource.getRepository(Account);
const donorRepo = AppDataSource.getRepository(Donor);
const bloodUnitRepo = AppDataSource.getRepository(BloodUnit);
const requestRepo = AppDataSource.getRepository(Request);
const eventRepo = AppDataSource.getRepository(Event);
const hospRepo = AppDataSource.getRepository(Hospital);
const orgRepo = AppDataSource.getRepository(Organization);
const findAllAccounts = async (req, res) => {
  try {
    const accounts = await accountRepo.find();
    res.status(200).json(accounts);
  } catch (error) {
    console.error("Error fetching accounts:", error);
    res.status(500).json({ message: "Lỗi server khi lấy danh sách tài khoản" });
  }
};
// get donor by api pagination
const getAccountPagination = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    // Tính offset
    const skip = (page - 1) * limit;

    // Lấy dữ liệu + đếm tổng số
    const [data, total] = await accountRepo.findAndCount({
      where: { status: "active" },
      skip,
      take: limit,
    });

    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data,
    });
  } catch (error) {
    console.error("Error fetching donors:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const inactiveAccount = async (req, res) => {
  try {
    const id = String(req.params.id || "").trim();
    if (!id) return res.status(400).json({ message: "Invalid id" });

    const result = await AppDataSource.createQueryBuilder()
      .update(Account)
      .set({ status: "Inactive" }) // đồng bộ với UI: "Active"/"Inactive"
      .where("accountID = :id", { id }) // id là string         // nếu có @DeleteDateColumn
      .execute();

    if (!result.affected) {
      return res.status(404).json({ message: "Account not found" });
    }
    return res.status(200).json({ message: "Account set to Inactive" });
  } catch (err) {
    console.error("inactiveAccount error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};
const countDonnors = async (req, res) => {
  const count = await donorRepo.count();
  return res.status(200).json({ count });
};
const CountBloodUnits = async (req, res) => {
  try {
    const count = await bloodUnitRepo.count();
    return res.status(200).json({ count });
  } catch (error) {
    console.error("Error counting blood units:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
const getRequests = async (req, res) => {
  try {
    const qb = requestRepo
      .createQueryBuilder("request")
      .where("request.status = :status", { status: "pending" });
    const results = await qb.getMany();
    return res.status(200).json(results);
  } catch (error) {
    console.error("Error fetching requests:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
const countRequestsPending = async (req, res) => {
  try {
    const count = await requestRepo.count({
      where: { status: "pending" },
    });

    return res.status(200).json({ count });
  } catch (error) {
    console.error("Error counting requests:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const countEventByStatus = async (req, res) => {
  try {
    const { status } = req.query; // lấy status từ query param

    let count;
    if (status && status.toLowerCase() !== "all") {
      count = await eventRepo.count({
        where: { status: status.toLowerCase() },
      });
    } else {
      count = await eventRepo.count();
    }

    return res.status(200).json({ count });
  } catch (error) {
    console.error("Error counting events:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
const getBloodUnitsByMonth = async (req, res) => {
  try {
    const currentDate = new Date();
    const sixMonthsAgo = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 5,
      1
    );

    const result = await bloodUnitRepo
      .createQueryBuilder("b")
      .leftJoin("b.event", "e")
      .select("DATE_FORMAT(e.startDate, '%Y-%m')", "month")
      .addSelect("b.blood_type", "blood_type")
      .addSelect("SUM(b.volume)", "total_volume")
      .addSelect("COUNT(b.unitID)", "total_units")
      .addSelect(
        `
  ROUND(
    SUM(b.volume) * 100.0 /
    SUM(SUM(b.volume)) OVER (PARTITION BY DATE_FORMAT(e.startDate, '%Y-%m')),
    2
  )
  `,
        "percent_of_vol"
      )

      .where("e.startDate >= :sixMonthsAgo", { sixMonthsAgo })
      .andWhere("e.startDate <= :currentDate", { currentDate })
      .andWhere("b.status = :status", { status: "available" })
      .groupBy("DATE_FORMAT(e.startDate, '%Y-%m')")
      .addGroupBy("b.blood_type")
      .orderBy("month", "DESC")
      .addOrderBy("b.blood_type", "ASC")
      .getRawMany();

    // Gom dữ liệu lại theo month
    const monthlyStats = {};
    result.forEach((row) => {
      const month = row.month;
      if (!monthlyStats[month]) {
        monthlyStats[month] = {
          month,
          blood_types: [],
          total_volume: 0,
          total_units: 0,
        };
      }

      const volume = Number(row.total_volume);
      const units = Number(row.total_units);

      monthlyStats[month].blood_types.push({
        blood_type: row.blood_type,
        volPercent: row.percent_of_vol,
        volume,
        units,
      });

      monthlyStats[month].total_volume += volume;
      monthlyStats[month].total_units += units;
    });

    const response = Object.values(monthlyStats);

    res.status(200).json({
      success: true,
      message: "Lấy thống kê volume máu theo tháng thành công",
      data: response,
    });
  } catch (error) {
    console.error("Error fetching blood units by month:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
const getEventsByMonth = async (req, res) => {
  try {
    const currentDate = new Date();
    const sixMonthsAgo = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 5,
      1
    );

    const result = await eventRepo
      .createQueryBuilder("e")
      .select("DATE_FORMAT(e.startDate, '%Y-%m')", "month")
      .addSelect("COUNT(e.eventid)", "total_events")
      .where("e.startDate >= :sixMonthsAgo", { sixMonthsAgo })
      .andWhere("e.startDate <= :currentDate", { currentDate })
      .andWhere("e.status != :status", { status: "cancelled" })
      .groupBy("DATE_FORMAT(e.startDate, '%Y-%m')")
      .orderBy("month", "ASC")
      .getRawMany();

    res.status(200).json({
      success: true,
      message: "Lấy thống kê số lượng sự kiện hiến máu theo tháng thành công",
      data: result,
    });
  } catch (error) {
    console.error("Error fetching events by month:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
const getDonorByAccountID = async (req, res) => {
  try {
    const accountID = req.query.accountID;
    const result = await donorRepo
      .createQueryBuilder("d")
      .where("d.accountID = :accountID", { accountID })
      .getOne();
    return res.status(200).json({ result });
  } catch (error) {
    console.error("Error fetching donor by accountID:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
const getHospitalByAccountID = async (req, res) => {
  try {
    const accountID = req.query.accountID;
    const result = await hospRepo
      .createQueryBuilder("d")
      .where("d.accountID = :accountID", { accountID })
      .getOne();
    return res.status(200).json({ result });
  } catch (error) {
    console.error("Error fetching hospital by accountID:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
const getOrgByAccountID = async (req, res) => {
  try {
    const accountID = req.query.accountID;
    const result = await orgRepo
      .createQueryBuilder("d")
      .where("d.accountID = :accountID", { accountID })
      .getOne();
    return res.status(200).json({ result });
  } catch (error) {
    console.error("Error fetching organization by accountID:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
const SavetheUser = async (req, res) => {
  try {
    const accountID = req.body.accountID;
    const updateFields = req.body.details;

    const donor = await donorRepo
      .createQueryBuilder("donor")
      .leftJoinAndSelect("donor.account", "account")
      .where("account.accountID = :accountID", { accountID })
      .getOne();

    if (!donor) {
      return res.status(404).json({ message: "Donor not found" });
    }

    donorRepo.merge(donor, updateFields);
    const updatedDonor = await donorRepo.save(donor);

    return res
      .status(200)
      .json({ message: "Donor updated successfully", donor: updatedDonor });
  } catch (error) {
    console.error("Save donor failed", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
const getBloodReport = async (req, res) => {
  try {
    const bloodInf = await bloodUnitRepo
      .createQueryBuilder("blood_unit")
      .select("blood_type", "blood type")
      .addSelect("status", "status")
      .addSelect("count(*) as unit")
      .addSelect("sum(count(*)) over (partition by blood_type)", "total")
      .groupBy("blood_type")
      .addGroupBy("status")
      .getRawMany();
    return res.status(200).json({ bloodInf });
  } catch (error) {
    console.error("Get blood information failed", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

module.exports = {
  findAllAccounts,
  inactiveAccount,
  countDonnors,
  CountBloodUnits,
  getRequests,
  countRequestsPending,
  countEventByStatus,
  getBloodUnitsByMonth,
  getEventsByMonth,
  getAccountPagination,
  getDonorByAccountID,
  getHospitalByAccountID,
  getOrgByAccountID,
  SavetheUser,
  getBloodReport,
};
