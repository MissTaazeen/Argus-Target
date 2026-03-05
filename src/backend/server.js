const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const reportRoutes = require("./routes/reportRoutes");
const lostRoutes = require("./routes/lostRoutes");

const app = express();

app.use(express.json());

/* API Routes */
app.use("/api/reports", reportRoutes);
app.use("/api/lost-items", lostRoutes);

/* Serve frontend */
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

/* Dynamic port for deployment */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});