import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        role: {
            type: String,
            required: true,
            enum: ["admin", "staff", "manager"], // Adjust roles if needed
            default: "staff"
        },
        salt: {
            type: String,
            required: true
        },
        passwordHash: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
