import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
    address_line1: {
        type: String,
        required: true,
    },
    city: {
        type: String,
        required: true,
    },
    state: {
        type: String,
        required: true, 
    },
    pincode: {
        type: Number,
        required: true,
    },
    country: {
        type: String,       
        required: true,
    },
    mobile: {
        type: Number,
        default: null,
    },

},{
    timestamps: true,
}
);

const AddressModel = mongoose.model("address", addressSchema);
export default AddressModel;