const express = require("express");

const {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
} = require("../controllers/ticketController");

const router = express.Router();

// Create ticket
router.post("/", createTicket);

// Get all tickets
router.get("/", getAllTickets);

// Get ticket by ID
router.get("/:id", getTicketById);

// Update ticket
router.put("/:id", updateTicket);

// Delete ticket
router.delete("/:id", deleteTicket);

module.exports = router;