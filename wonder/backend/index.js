import express from "express";
import dotenv from "dotenv";
import adminRoutes from "./routes/admin.js";
import authRoutes from "./routes/auth.js";
import { tenantResolver } from "./middleware/tenantResolver.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(express.json());
 
app.use(cors());

app.get("/", (req, res) => {
  res.send("API Running...");
});
// Mother Admin (No tenant)
app.use("/admin", adminRoutes);

// Tenant Routes
// app.use(tenantResolver);
app.use("/tenant", tenantResolver);
app.use("/auth", tenantResolver, authRoutes);
 
 
app.listen(process.env.PORT, () => {
  console.log("Server running on port 5000");
});
