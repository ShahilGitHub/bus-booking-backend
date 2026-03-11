const Ticket = require("../models/Ticket");

const seedSeats = async () => {
  const count = await Ticket.countDocuments();

  if (count === 0) {
    const seats = [];

    for (let i = 1; i <= 40; i++) {
      seats.push({
        seatNumber: i,
        status: "open"
      });
    }

    await Ticket.insertMany(seats);
    console.log("40 seats created in database");
  }
};

module.exports = seedSeats;