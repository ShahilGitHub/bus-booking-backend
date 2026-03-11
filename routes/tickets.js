const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");


// Get all tickets
router.get("/", async (req, res) => {
  const tickets = await Ticket.find();
  res.json(tickets);
});


// Get open tickets
router.get("/open", async (req, res) => {
  const tickets = await Ticket.find({ status: "open" });
  res.json(tickets);
});


// Get closed tickets
router.get("/closed", async (req, res) => {
  const tickets = await Ticket.find({ status: "closed" });
  res.json(tickets);
});


// Book ticket
router.post("/:seatNumber", async (req, res) => {
  const { firstName, lastName, email } = req.body;

  const updatedTicket = await Ticket.findOneAndUpdate(
    { seatNumber: req.params.seatNumber },
    {
      firstName,
      lastName,
      email,
      status: "closed",
      bookingDate: new Date()
    },
    { new: true, upsert: true }
  );

  res.json(updatedTicket);
});


// Reset seats
router.post("/admin/reset", async (req, res) => {
  await Ticket.updateMany({}, { status: "open" });
  res.json({ message: "All seats reset" });
});


module.exports = router;