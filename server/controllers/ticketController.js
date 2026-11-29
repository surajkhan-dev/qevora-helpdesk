
const mongoose = require("mongoose");
const Ticket = require("../models/Ticket");

// Escape special regex characters
const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// Validate MongoDB ObjectId
const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

// Allowed values
const ALLOWED_STATUSES = [
  "Open",
  "In Progress",
  "Resolved",
];

const ALLOWED_PRIORITIES = [
  "Low",
  "Medium",
  "High",
];

const ALLOWED_CATEGORIES = [
  "Technical Support",
  "Billing",
  "Account Issues",
  "Other",
];

// Validation limits
const SUBJECT_MIN_LENGTH = 5;
const SUBJECT_MAX_LENGTH = 100;

const DESCRIPTION_MIN_LENGTH = 10;
const DESCRIPTION_MAX_LENGTH = 1000;

// CREATE TICKET
const createTicket = async (req, res) => {
  try {
    const { subject, category, priority, description } = req.body;

    if (
      typeof subject !== "string" ||
      typeof category !== "string" ||
      typeof priority !== "string" ||
      typeof description !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required ticket details.",
      });
    }

    const cleanSubject = subject.trim();
    const cleanCategory = category.trim();
    const cleanDescription = description.trim();

    if (
      cleanSubject.length < SUBJECT_MIN_LENGTH ||
      cleanSubject.length > SUBJECT_MAX_LENGTH
    ) {
      return res.status(400).json({
        success: false,
        message: "Subject must contain 5 to 100 characters.",
      });
    }

    if (!ALLOWED_CATEGORIES.includes(cleanCategory)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket category.",
      });
    }

    if (!ALLOWED_PRIORITIES.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket priority.",
      });
    }

    if (
      cleanDescription.length < DESCRIPTION_MIN_LENGTH ||
      cleanDescription.length > DESCRIPTION_MAX_LENGTH
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must contain 10 to 1000 characters.",
      });
    }

    const ticket = await Ticket.create({
      subject: cleanSubject,
      category: cleanCategory,
      priority,
      description: cleanDescription,
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Ticket created successfully.",
      data: ticket,
    });
  } catch (error) {
    console.error("Create Ticket Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to create ticket.",
    });
  }
};

// GET ALL TICKETS
const getAllTickets = async (req, res) => {
  try {
    const {
      search,
      status,
      priority,
      category,
      page = 1,
      limit = 10,
    } = req.query;

    const currentPage = Number(page);
    const pageLimit = Number(limit);

    if (
      !Number.isInteger(currentPage) ||
      !Number.isInteger(pageLimit) ||
      currentPage < 1 ||
      pageLimit < 1 ||
      pageLimit > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid page or limit.",
      });
    }

    const filter =
      req.user.role === "admin"
        ? {}
        : { createdBy: req.user._id };

    // Search
    if (search !== undefined) {
      if (typeof search !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid search query.",
        });
      }

      if (search.trim().length > 100) {
        return res.status(400).json({
          success: false,
          message: "Search query is too long.",
        });
      }

      if (search.trim()) {
        const searchRegex = new RegExp(
          escapeRegex(search.trim()),
          "i"
        );

        filter.$or = [
          { subject: searchRegex },
          { description: searchRegex },
          { category: searchRegex },
        ];
      }
    }

    // Status filter
    if (status) {
      if (
        typeof status !== "string" ||
        !ALLOWED_STATUSES.includes(status)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket status.",
        });
      }

      filter.status = status;
    }

    // Priority filter
    if (priority) {
      if (
        typeof priority !== "string" ||
        !ALLOWED_PRIORITIES.includes(priority)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket priority.",
        });
      }

      filter.priority = priority;
    }

    // Category filter
    if (category) {
      if (typeof category !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket category.",
        });
      }

      const cleanCategory = category.trim();

      if (!ALLOWED_CATEGORIES.includes(cleanCategory)) {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket category.",
        });
      }

      filter.category = cleanCategory;
    }

    const totalTickets = await Ticket.countDocuments(filter);

    const tickets = await Ticket.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip((currentPage - 1) * pageLimit)
      .limit(pageLimit);

    const totalPages = Math.ceil(totalTickets / pageLimit);

    return res.status(200).json({
      success: true,
      count: tickets.length,
      pagination: {
        totalTickets,
        totalPages,
        currentPage,
        limit: pageLimit,
        hasNextPage: currentPage < totalPages,
        hasPrevPage: currentPage > 1 && totalPages > 0,
      },
      data: tickets,
    });
  } catch (error) {
    console.error("Get Tickets Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch tickets.",
    });
  }
};

// GET TICKET BY ID
const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID.",
      });
    }

    const filter =
      req.user.role === "admin"
        ? { _id: id }
        : {
            _id: id,
            createdBy: req.user._id,
          };

    const ticket = await Ticket.findOne(filter);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: ticket,
    });
  } catch (error) {
    console.error("Get Ticket Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch ticket.",
    });
  }
};

// UPDATE TICKET
const updateTicket = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID.",
      });
    }

    const {
      subject,
      category,
      priority,
      description,
      status,
    } = req.body;

    const isAdmin = req.user.role === "admin";
    const updateData = {};

    if (subject !== undefined) {
      if (typeof subject !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket subject.",
        });
      }

      const cleanSubject = subject.trim();

      if (
        cleanSubject.length < SUBJECT_MIN_LENGTH ||
        cleanSubject.length > SUBJECT_MAX_LENGTH
      ) {
        return res.status(400).json({
          success: false,
          message: "Subject must contain 5 to 100 characters.",
        });
      }

      updateData.subject = cleanSubject;
    }

    if (category !== undefined) {
      if (
        typeof category !== "string" ||
        !ALLOWED_CATEGORIES.includes(category.trim())
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket category.",
        });
      }

      updateData.category = category.trim();
    }

    if (priority !== undefined) {
      if (
        typeof priority !== "string" ||
        !ALLOWED_PRIORITIES.includes(priority)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket priority.",
        });
      }

      updateData.priority = priority;
    }

    if (description !== undefined) {
      if (typeof description !== "string") {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket description.",
        });
      }

      const cleanDescription = description.trim();

      if (
        cleanDescription.length < DESCRIPTION_MIN_LENGTH ||
        cleanDescription.length > DESCRIPTION_MAX_LENGTH
      ) {
        return res.status(400).json({
          success: false,
          message: "Description must contain 10 to 1000 characters.",
        });
      }

      updateData.description = cleanDescription;
    }

    // Only admins can update ticket status
    if (status !== undefined) {
      if (!isAdmin) {
        return res.status(403).json({
          success: false,
          message: "Only admins can change ticket status.",
        });
      }

      if (
        typeof status !== "string" ||
        !ALLOWED_STATUSES.includes(status)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid ticket status.",
        });
      }

      updateData.status = status;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update.",
      });
    }

    const filter = isAdmin
      ? { _id: id }
      : {
          _id: id,
          createdBy: req.user._id,
        };

    const ticket = await Ticket.findOneAndUpdate(
      filter,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ticket updated successfully.",
      data: ticket,
    });
  } catch (error) {
    console.error("Update Ticket Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to update ticket.",
    });
  }
};

// DELETE TICKET
const deleteTicket = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID.",
      });
    }

    const filter =
      req.user.role === "admin"
        ? { _id: id }
        : {
            _id: id,
            createdBy: req.user._id,
          };

    const ticket = await Ticket.findOneAndDelete(filter);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ticket deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Ticket Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Failed to delete ticket.",
    });
  }
};

module.exports = {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
};
