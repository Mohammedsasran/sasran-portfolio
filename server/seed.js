import "dotenv/config";
import mongoose from "mongoose";
import data from "./data.js";
await mongoose.connect(process.env.MONGO_URI);
const col = mongoose.connection.collection("portfolios");
await col.deleteMany({});
await col.insertOne(data);
console.log("Seeded");
process.exit(0);
