require('dotenv').config();
const express = require('express')
const connectDB = require('./config/db');
const cors = require("cors");
const paymentRoutes = require("./routes/payment.routes");

connectDB();

const app = express();
app.use(express.json());

app.use(
    cors({
        origin: "*"
    })
)
 
// app.use(cors({ origin: "*" }));
// app.options("*", cors());


app.use("/api/payment", paymentRoutes);

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})