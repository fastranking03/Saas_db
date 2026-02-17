import express from "express";
import { createTenant } from "../services/tenantService.js";

const router = express.Router();

router.post("/create-owner", async (req, res) => {
  try {
    const db = await createTenant(req.body);

    res.json({
      success: true,
      db
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
