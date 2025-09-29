import express from "express";
import { createBruxo, deleteBruxos, getAllBruxos, getBruxosById, updateBruxo  } from "../controllers/bruxosController.js";

const router = express.Router();

router.get("/", getAllBruxos);
router.get("/:id", getBruxosById);
router.post("/", createBruxo);
router.delete("/:id", deleteBruxos);
router.put("/:id", updateBruxo);

export default router;