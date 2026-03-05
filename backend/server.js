const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const reportRoutes = require("./routes/reportRoutes");
const lostRoutes = require("./routes/lostRoutes"); // ✅ NEW

const app = express();
app.use(express.json());

/* Routes */
app.use("/api/reports", reportRoutes);
app.use("/api/lost-items", lostRoutes); // ✅ NEW

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
