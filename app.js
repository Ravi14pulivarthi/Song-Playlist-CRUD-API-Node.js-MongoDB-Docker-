const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");
const songRoutes = require("./src/routes/songRoutes");

dotenv.config();
const app = express();

app.use(express.json());
connectDB();

app.use("/api", songRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server Running on Port ${PORT}`);
});
