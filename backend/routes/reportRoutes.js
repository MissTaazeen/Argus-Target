const express = require("express");
const router = express.Router();

const {
  createReport,
  getAllReports,
  getReportByTicket,
} = require("../controllers/reportController");

/* POST: Submit Report */
router.post("/", createReport);

/* GET: View All Reports */
router.get("/", getAllReports);

/* GET: Track Report */
router.get("/:ticketId", getReportByTicket);

module.exports = router;