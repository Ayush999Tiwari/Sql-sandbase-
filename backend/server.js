require("dotenv").config();
console.log(process.env.DATABASE_URL);
const app = require("./src/app");
const mongoose = require("mongoose");
const connectDB = require("./src/config/db");

connectDB();

const PORT = process.env.PORT || 5000;
console.log("LLM API KEY:", process.env.LLM_API_KEY);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});