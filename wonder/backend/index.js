import express from "express";
import dotenv from "dotenv";
import adminRoutes from "./routes/admin.js";
import authRoutes from "./routes/auth.js";
import { tenantResolver } from "./middleware/tenantResolver.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors())

// Mother Admin (No tenant)
app.use("/admin", adminRoutes);

// Tenant Routes
app.use(tenantResolver);
app.use("/auth", authRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server running on port 5000");
});
