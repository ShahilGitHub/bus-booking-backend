const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");


// Get all tickets
router.get("/", async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Get open tickets
router.get("/open", async (req, res) => {
  try {
    const tickets = await Ticket.find({ status: "open" });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Get closed tickets
router.get("/closed", async (req, res) => {
  try {
    const tickets = await Ticket.find({ status: "closed" });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Book ticket
router.post("/:seatNumber", async (req, res) => {
  try {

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

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// DELETE one ticket (reset only one seat)
router.delete("/:seatNumber", async (req, res) => {

  try {

    const seatNumber = req.params.seatNumber;

    const ticket = await Ticket.findOne({ seatNumber });

    if (!ticket) {
      return res.status(404).json({ message: "Seat not found" });
    }

    ticket.firstName = "";
    ticket.lastName = "";
    ticket.email = "";
    ticket.status = "open";
    ticket.bookingDate = null;

    await ticket.save();

    res.json({ message: "Seat booking deleted" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});


// UPDATE passenger details
router.put("/:seatNumber", async (req, res) => {

  try {

    const seatNumber = req.params.seatNumber;
    const { firstName, lastName, email } = req.body;

    const ticket = await Ticket.findOne({ seatNumber });

    if (!ticket) {
      return res.status(404).json({ message: "Seat not found" });
    }

    ticket.firstName = firstName;
    ticket.lastName = lastName;
    ticket.email = email;

    await ticket.save();

    res.json(ticket);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});


// Reset all seats
router.post("/admin/reset", async (req, res) => {
  try {

    await Ticket.updateMany({}, {
      firstName: "",
      lastName: "",
      email: "",
      status: "open",
      bookingDate: null
    });

    res.json({ message: "All seats reset" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;