import Note from "../models/note.model.js";
import logger from "../utils/logger.js";

export const healthController = async (req, res) => {
  logger.info(`${req.method} ${req.url} endpoint was hit`);
  res.json({
    message: "service up and running...",
  });
};

export const getAllNotesController = async (req, res) => {
  logger.info(`${req.method} ${req.url} endpoint was hit`);
  try {
    const notes = await Note.find({});
    if (notes.length === 0) {
      res.status(204).json({
        success: false,
        message: "No notes found",
      });
    }

    logger.info("All notes were fetched");
    res.status(200).json({
      success: true,
      message: "All Notes fetched succssfully",
      notes,
    });
  } catch (error) {
    logger.error("Error in getAllNotesController", {
      message: error.message,
      stack: error.stack,
    });
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const createNewNoteController = async (req, res) => {
  logger.info(`${req.method} ${req.url} endpoint was hit`);
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      logger.warn(`${req.method} ${req.url} All fields were not provided`);
      res.status(500).json({
        success: false,
        message: "All fields are required!",
      });
    }

    const newlyCreatedNote = await Note.create({
      title,
      description,
    });

    logger.info(`note: ${newlyCreatedNote._id} created`);
    res.status(201).json({
      success: true,
      message: "Note created successfully",
      newlyCreatedNote,
    });
  } catch (error) {
    logger.error("Error in createNewNoteController", {
      message: error.message,
      stack: error.stack,
    });
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const findNoteByIdController = async (req, res) => {
  logger.info(`${req.method} ${req.url} endpoint was hit`);
  try {
    const noteId = req.params.id;
    const note = await Note.findById(noteId);
    if (!note) {
      res.status(204).json({
        success: false,
        message: "No note found",
      });
    }
    logger.info(`note: ${noteId} fetched`);
    res.status(200).json({
      success: true,
      message: "Note fetched succssfully",
      note,
    });
  } catch (error) {
    logger.error("Error in findNoteByIdController", {
      message: error.message,
      stack: error.stack,
    });
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const editNoteByIdController = async (req, res) => {
  logger.info(`${req.method} ${req.url} endpoint was hit`);
  try {
    const noteId = req.params.id;
    const note = await Note.findById(noteId);
    if (!note) {
      res.status(204).json({
        success: false,
        message: "No note found",
      });
    }

    const { title, description } = req.body;
    const newlyEditedNote = await Note.findByIdAndUpdate(
      noteId,
      {
        title,
        description,
      },
      { new: true },
    );

    logger.info(`note: ${noteId} edited`);
    res.status(200).json({
      success: true,
      message: "Note updated succssfully",
      newlyEditedNote,
    });
  } catch (error) {
    logger.error("Error in editNoteByIdController", {
      message: error.message,
      stack: error.stack,
    });
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteNoteByIdController = async (req, res) => {
  logger.info(`${req.method} ${req.url} endpoint was hit`);
  try {
    const noteId = req.params.id;

    const deleteNote = await Note.findByIdAndDelete(noteId);
    if (!deleteNote) {
      return res.status(404).json({
        success: false,
        message: "No note found",
      });
    }
    logger.info(`note: ${noteId} deleted`);
    return res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (error) {
    logger.error("Error in deleteNoteByIdController", {
      message: error.message,
      stack: error.stack,
    });
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
