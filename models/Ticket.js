const mongoose = require("mongoose");

const TicketSchema = new mongoose.Schema({
  seatNumber: {
    type: Number,
    required: true
  },
  firstName: {
    type: String,
    default: ""
  },
  lastName: {
    type: String,
    default: ""
  },
  email: {
    type: String,
    default: ""
  },
  status: {
    type: String,
    default: "open"
  },
  bookingDate: {
    type: Date
  }
});

module.exports = mongoose.model("Ticket", TicketSchema);