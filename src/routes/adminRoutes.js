import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { requireRole } from "../middlewares/requireRole.js";

const router = express.Router();

// Only admins can access this
router.get("/stats", protect, requireRole("admin"), (req, res) => {
  res.json({
    message: "Admin stats access granted",
    user: req.user,
  });
});

export default router;
