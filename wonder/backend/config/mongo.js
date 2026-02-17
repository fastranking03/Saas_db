import mongoose from "mongoose";

const connections = {};

export const connectMaster = async () => {
  return mongoose.createConnection(
    process.env.MONGO_URI + "/saas_master"
  );
};

export const connectTenant = async (dbName) => {
  if (connections[dbName]) return connections[dbName];

  const conn = await mongoose.createConnection(
    process.env.MONGO_URI + "/" + dbName
  );

  connections[dbName] = conn;

  return conn;
};
