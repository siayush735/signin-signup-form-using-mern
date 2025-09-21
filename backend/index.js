const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
require('./model/db');
const bodyParser = require("body-parser");
const AuthRouter = require('./Routes/AuthRouter');
const ProductRouter = require('./Routes/ProductRoutes');
const cors = require('cors');

const app = express();
const PORT = 8080;

app.get("/ping", (req, res) => {
  res.send("Pong");
});

app.use(bodyParser.json());
app.use(cors());
app.use('/auth',AuthRouter);
app.use('/product',ProductRouter);
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
