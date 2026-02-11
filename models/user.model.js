import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,  "Name is required"] ,
    },
    email: {
        type: String,
        required: [true, "Email is required"] ,
        unique: true,   
    },
    password: {
        type: String,
        required: [true, "Password is required"],
    },
    avatar: {
        type: String,
        default: "",       
    },
    mobile: {
        type: Number,
        default: null,
    },
    refresh_token: {
        type: String,
        default: "",
    },
      access_token: {
        type: String,
        default: "",
    },

    verify_email: {
        type: Boolean,
        default: false,
    },
    last_login_date: {
        type: Date,
        default: null,
    },
    status: {
        type: String,
        enum: ["active", "inactive", "suspended"],
        default: "active",
    },
    address_deatails: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "address",
        }
    ],
    shopping_cart: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "cartproduct",
        }
    ],
    orderHistory: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "order",
        }
    ],
    forgot_password_otp: {
        type: Number,
        default: null,
    },
    forgot_password_expiry: {
        type: Date,
        default: null,
    },
    role: {
        type: String,
        enum: ["ADMIN", "USER"],
        default: "USER",
    },       
}, { timestamps: true });


const UserModel = mongoose.model("User", userSchema);

export default UserModel;