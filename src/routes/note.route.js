import express from "express";
import { createNewNoteController, deleteNoteByIdController, editNoteByIdController, findNoteByIdController, getAllNotesController, healthController } from "../controllers/note.controller.js";

const router = express.Router();

router.get("/health", healthController);
router.get("/",getAllNotesController);
router.post("/new",createNewNoteController);
router.get("/:id",findNoteByIdController);
router.patch("/:id",editNoteByIdController);
router.delete("/:id",deleteNoteByIdController);

export default router;