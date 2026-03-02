// seed.js
require("dotenv").config();
const mongoose = require("mongoose");
const Assignment = require("./src/models/Assignment");

const assignments = [
  { seqId: 1, title: "Select All Users", question: "Write a query to fetch all columns from the users table.", difficulty: "easy" },
  { seqId: 2, title: "Filter by Age", question: "Fetch all users where age is greater than 25.", difficulty: "easy" },
  { seqId: 3, title: "Count Users", question: "Count total number of users in the users table.", difficulty: "medium" },
  { seqId: 4, title: "Group by Country", question: "Find total number of users grouped by country.", difficulty: "medium" },
  { seqId: 5, title: "Join Users and Orders", question: "Fetch user name and their orders using INNER JOIN.", difficulty: "hard" },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("MongoDB Connected");

    await Assignment.deleteMany({});
    console.log("Old assignments cleared");

    await Assignment.insertMany(assignments);
    console.log("New assignments inserted");

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
}

seedDatabase();