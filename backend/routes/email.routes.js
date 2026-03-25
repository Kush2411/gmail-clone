import express from "express";
import {
  createEmail,
  deleteEmail,
  getEmail,
  getEmailById,
  updateEmail,
} from "../controllers/email.controllers.js";
import isAuthenticated from "../middleware/isAuthenticated.js";

const router = express.Router();

router.get("/get", isAuthenticated, getEmail);

router.get("/get/:id", isAuthenticated, getEmailById);

router.post("/create", isAuthenticated, createEmail);

router.delete("/:id", isAuthenticated, deleteEmail);

router.put("/:id", isAuthenticated, updateEmail);

export default router;
