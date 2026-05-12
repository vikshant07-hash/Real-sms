const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(cors({
  origin: "*"
}));

app.use(express.json());

/* ================= STATIC FILES ================= */
app.use("/uploads", express.static("uploads"));

/* ================= ROUTES ================= */
app.use("/images", require("./routes/images"));
app.use("/notifications", require("./routes/notifications"));
app.use("/downloads", require("./routes/downloads"));
app.use("/gallery", require("./routes/galleryRoutes"));

app.use("/faculty", require("./routes/facultyRoutes"));
app.use("/admin/faculty", require("./routes/adminFacultyRoutes"));

app.use("/contact", require("./routes/contactRoutes"));
app.use("/admin/contact", require("./routes/contactAdmin"));

app.use("/", require("./routes/auth"));

app.use("/analytics", require("./routes/analytics"));

app.use("/api/student", require("./routes/studentRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

/* ================= HEALTH CHECK ================= */
app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});

/* ================= START SERVER ================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});