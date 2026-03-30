require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Setup
const client = new MongoClient(process.env.MONGO_URI);
let db;

// 🔥 Connect to MongoDB
async function connectDB() {
  try {
    await client.connect();
    db = client.db("portfolio"); // database name
    console.log("✅ MongoDB Connected (Official Driver)");
  } catch (error) {
    console.error("❌ DB Connection Error:", error);
    process.exit(1);
  }
}

// ✅ Routes
app.post("/api/contact", async (req, res) => {
  try {
    const result = await db.collection("contacts").insertOne(req.body);
    res.json({ message: "Saved!", data: result });
  } catch (error) {
    res.status(500).json({ error: "Failed to save data" });
  }
});

// ✅ Default Route
app.get("/", (req, res) => {
  res.send("API running...");
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});