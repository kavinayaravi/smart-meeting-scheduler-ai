const express = require("express");
const router = express.Router();
const Meeting = require("../models/Meeting");
const { protect } = require("../middleware/authMiddleware"); // import the middleware

// CREATE a new meeting (protected route)
router.post("/", protect, async (req, res) => {
  try {
    // req.user is available from the protect middleware
    const newMeeting = new Meeting({
      ...req.body,
      createdBy: req.user._id // optional: track who created the meeting
    });
    await newMeeting.save();
    res.status(201).json(newMeeting);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET all meetings (protected)
router.get("/", protect, async (req, res) => {
  try {
    const meetings = await Meeting.find().populate("attendees", "name email");
    res.json(meetings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Other routes (GET by ID, PUT, DELETE) → also add `protect` if needed
router.get("/:id", protect, async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id).populate("attendees","name email");
    if (!meeting) return res.status(404).json({ error: "Meeting not found" });
    res.json(meeting);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;