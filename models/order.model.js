import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({    
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    orderId: {
        type: String,
        require: [true, "Order ID is required"],
        default: "",    
    },
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "product",
        },
    product_details: {
            type: String,
            image:Array,
        },
    paymentId: {
        type: String,   
        default: "",    
    },
    payment_status: {
        type: String,
        default: "",   
    },
    delivery_address: { 
        type: mongoose.Schema.ObjectId,
        ref: "address",
    },
    subTotalAmt: {
        type: Number,
        default: 0,
    },
    totalAmt: {
        type: Number,
        default: 0,
    },
    invoice_recipt:{
        type: String,
        default: "",
    }
    }
,{
    timestamps: true,
});




const OrderModel = mongoose.model("order", categorySchema);
export default OrderModel;