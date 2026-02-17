import mongoose from "mongoose";

export const ownerSchema = new mongoose.Schema({
  companyName: String,
  email: String,
  domain: String,
  dbName: String,
  plan: String,
  status: { type: String, default: "active" },
  createdAt: { type: Date, default: Date.now }
});
