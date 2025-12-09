require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const app = express();

// Configure body-parser middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Connect to MongoDB with error handling
mongoose.connect(process.env.MONGODB_URI, )
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));



app.get("/", (req, res) => {
  res.send(`
    <form method="POST" action="/register">
      <input name="username" placeholder="Username" required /><br>
      <input name="password" placeholder="Password" required /><br>
      <button type="submit">Register</button>
    </form>
  `);
});


app.use("/category", require("./routes/categoryRoutes"));
app.use("/product", require("./routes/productRoute"));
app.use("/api", require("./routes/relationsRoutes"));




app.listen(3000, () => console.log("Server running on http://localhost:3000"));
