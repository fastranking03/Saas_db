import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const User = req.tenantDB.model(
    "User",
    new mongoose.Schema({
      email: String,
      password: String,
      role: String
    })
  );

  const user = await User.findOne({ email });

  if (!user) return res.status(404).send("User not found");

  const match = await bcrypt.compare(password, user.password);

  if (!match) return res.status(401).send("Invalid password");

  const token = jwt.sign(
    {
      uid: user._id,
      role: user.role,
      db: req.owner.dbName
    },
    process.env.JWT_SECRET
  );

  res.json({ token });
});

export default router;
