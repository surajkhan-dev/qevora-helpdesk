const express = require("express");
const { protect } = require("../middleware/authMiddleware");

const {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
} = require("../controllers/ticketController");

const router = express.Router();

// Create ticket
router.post("/", protect, createTicket);

// Get all tickets
router.get("/", protect, getAllTickets);

// Get ticket by ID
router.get("/:id", protect, getTicketById);

// Update ticket
router.put("/:id", protect, updateTicket);

// Delete ticket
router.delete("/:id", protect, deleteTicket);

module.exports = router;