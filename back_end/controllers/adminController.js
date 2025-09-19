const { AppDataSource } = require("../data-source.js");
const Account = require("../entities/Account.js");
const Donor = require("../entities/Donor.js");
const BloodUnit = require("../entities/BloodUnit.js");
const Request =require("../entities/Request.js");
const Event =require("../entities/Event.js");
const { get } = require("../index.js");
const accountRepo = AppDataSource.getRepository(Account);
const donorRepo = AppDataSource.getRepository(Donor);
const bloodUnitRepo = AppDataSource.getRepository(BloodUnit);
const requestRepo = AppDataSource.getRepository(Request);
const eventRepo = AppDataSource.getRepository(Event);
const findAllAccounts = async (req, res) => {
  try {
    const accounts = await accountRepo.find();
    res.status(200).json(accounts);
  } catch (error) {
    console.error("Error fetching accounts:", error);
    res.status(500).json({ message: "Lỗi server khi lấy danh sách tài khoản" });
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
const countRequests = async (req, res) => {
  try {
    const count = await requestRepo.count();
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
module.exports = {
  findAllAccounts,
  inactiveAccount,
  countDonnors,
  CountBloodUnits,
  getRequests,
  countRequests,
  countEventByStatus
};
