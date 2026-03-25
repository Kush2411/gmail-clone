import express from "express";
const router = express.Router();
import userRoutes from "./user.routes.js";
import emailRoutes from "./email.routes.js";

router.use("/user", userRoutes);

router.use("/email", emailRoutes);

export default router;
