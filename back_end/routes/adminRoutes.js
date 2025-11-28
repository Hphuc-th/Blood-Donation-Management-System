const express = require("express");
const router = express.Router();
const admin = require("../controllers/adminController.js");
router.get("/getAccounts", admin.findAllAccounts);
router.patch("/deleteAccounts/:id", admin.inactiveAccount);
router.get("/countDonors", admin.countDonnors);
router.get("/countBloodUnits", admin.CountBloodUnits);
router.get("/getRequests", admin.getRequests);
router.get("/countRequestsPending", admin.countRequestsPending);
router.get("/countEventByStatus", admin.countEventByStatus);
router.get("/getBloodByMonth", admin.getBloodUnitsByMonth);
router.get("/getNumberOfEventByMonth", admin.getEventsByMonth);
router.get("/getAccountPagination", admin.getAccountPagination);
router.get("/getDonorByAccountID", admin.getDonorByAccountID);
router.get("/getHospitalByAccountID", admin.getHospitalByAccountID);
router.get("/getOrganizationByAccountID", admin.getOrgByAccountID);
router.post("/SaveUserAfterEdit", admin.SavetheUser);
router.get("/getBloodReport",admin.getBloodReport)
module.exports = router;
