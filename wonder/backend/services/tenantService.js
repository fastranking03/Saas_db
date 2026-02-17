import { connectMaster, connectTenant } from "../config/mongo.js";
import mongoose from "mongoose";

export const createTenant = async (data) => {
  const master = await connectMaster();

  const dbName = "tenant_" + data.companyName.toLowerCase();

  // Save owner in master DB
  await master.collection("owners").insertOne({
    companyName: data.companyName,
    email: data.email,
    domain: data.domain,
    dbName,
    plan: data.plan,
    createdAt: new Date()
  });

  // Create Tenant DB
  const tenantDB = await connectTenant(dbName);

  // Create first admin user
  await tenantDB.collection("users").insertOne({
    name: "Admin",
    email: data.email,
    role: "admin",
    password: data.password, // hash in real app
    createdAt: new Date()
  });

  return dbName;
};
