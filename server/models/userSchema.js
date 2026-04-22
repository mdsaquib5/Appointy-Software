import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/],
        },
        password: {
            type: String,
            required: true,
            minlength: 6,
            select: false,
        },
        number: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ["admin", "user"],
            default: "user",
        },
        profilePic: {
            type: String,
        },
        specialization: {
            type: String,
        },
        bio: {
            type: String,
        },
    },



    { timestamps: true }
);

export default mongoose.model("User", userSchema);