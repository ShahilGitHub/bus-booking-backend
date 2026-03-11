const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const seedSeats = require("./utils/seedSeats");

dotenv.config();

connectDB().then(() => {
  seedSeats();
});

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/tickets", require("./routes/tickets"));

app.get("/", (req, res) => {
  res.send("Bus Booking API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});