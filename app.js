require("dotenv").config();
const express = require("express");
const pool = require("./db/dbConfig");
const productRoute= require("./routes/products");
const cors= require('cors');
const bodyParser = require('body-parser')

const app = express();
app.use(express.json());
app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res)=>{
  res.send("API is Running with MVC Pattern");
});

app.use('/api/v1/product', productRoute);
const PORT= process.env.PORT || 4000;


(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("Connected to MySQL");
    connection.release();
  } catch (err) {
    console.error("DB connection failed:", err);
  }
})();


app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
