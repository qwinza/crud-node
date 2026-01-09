const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/categories", require("./routes/categories"));
app.use("/api/suppliers", require("./routes/suppliers"));
app.use("/api/products", require("./routes/products"));

app.get("/", (req, res) => {
  res.send("Inventory API is running...");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
