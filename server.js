require("dotenv").config();

const express = require("express");
const passport = require("passport");
const cors = require("cors");

const connectDB = require("./config/db");

require("./config/passport");

const userRoutes = require("./routes/userRoutes");
const bookmarkRoutes = require("./routes/bookmarkRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use(passport.initialize());

app.use("/api/users", userRoutes);

app.use("/api/bookmarks", bookmarkRoutes);

app.get("/", (req, res) => {
  res.send("API running...");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});