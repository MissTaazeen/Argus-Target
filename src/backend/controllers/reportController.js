const reports = require("../data/reportsStore");

function generateTicketId() {
  const random = Math.floor(1000 + Math.random() * 9000);
  return "TS-" + random;
}

/* Submit Report */
exports.createReport = (req, res) => {
  const { incidentType, incidentTitle, location } = req.body;

  if (!incidentType || !incidentTitle || !location) {
    return res.status(400).json({
      error: "incidentType, incidentTitle, and location are required",
    });
  }

  const newReport = {
    ticketId: generateTicketId(),
    ...req.body,
    status: "Submitted",
    createdAt: new Date(),
  };

  reports.push(newReport);

  res.status(201).json({
    message: "Report Submitted Successfully",
    report: newReport,
  });
};

/* Get All Reports */
exports.getAllReports = (req, res) => {
  res.json(reports);
};

/* Get By Ticket */
exports.getReportByTicket = (req, res) => {
  const report = reports.find(
    (r) => r.ticketId === req.params.ticketId
  );

  if (!report) {
    return res.status(404).json({ error: "Ticket Not Found" });
  }

  res.json(report);
};