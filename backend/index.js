// server/index.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const sequelize = require("./config/db");
const expenseRoutes = require("./routes/expenses");

dotenv.config();

const app = express();
// Middleware to handle CORS
// ✅ Allow ALL origins, methods, and headers
app.use(
  cors({
    origin: "*", // allow any domain
    methods: ["GET", "POST", "DELETE", "PUT", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use("/api/expenses", expenseRoutes);

const PORT = process.env.PORT || 5000;

sequelize
  .sync()
  .then(() => {
    console.log("Database connected and synced");
    app.listen(PORT, () =>
      console.log(`Server running at http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("DB connection failed:", err));

