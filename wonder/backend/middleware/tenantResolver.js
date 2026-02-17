import { connectMaster, connectTenant } from "../config/mongo.js";
import mongoose from "mongoose";

let masterDB;

export const tenantResolver = async (req, res, next) => {
  try {
    if (!masterDB) {
      masterDB = await connectMaster();
    }

    const Owner = masterDB.model("Owner", ownerSchema);

    const domain = req.hostname;

    const owner = await Owner.findOne({ domain });

    if (!owner) {
      return res.status(404).json({ error: "Tenant not found" });
    }

    req.tenantDB = await connectTenant(owner.dbName);
    req.owner = owner;

    next();
  } catch (err) {
    res.status(500).json({ error: "Tenant resolve failed" });
  }
};
