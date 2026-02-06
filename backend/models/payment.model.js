const { default: mongoose, Types } = require('mongoose');

const paymentSchema = new mongoose.Schema(
    {
        user_id: String,
        order_id:{
            type: String,
            require: true,
        },
        payment_id: String,
        amount: {
            type: Number,
            require: true,

        },
        status:{
           type: String,
           enum: ["CREATED", "FAILURE", "SUCCESS", "PENDING","DECLINED"],
           default: "CREATED",
        },
    },
    {
       timestamps: true, 
    }

);
 
const PaymentModel = mongoose.model("payment", paymentSchema);

module.exports = PaymentModel;