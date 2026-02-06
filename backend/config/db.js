const { default: mongoose } = require('mongoose')
const connectDB = async () => {
    try {
        let res = await mongoose.connect("mongodb://0.0.0.0/rzp");

        if (res) {
            console.log("Database connected");
        }


    } catch (error) {
        console.log("Database connection error:", error);
    }
}

module.exports = connectDB