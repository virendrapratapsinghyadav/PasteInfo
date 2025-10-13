import mongoose from "mongoose";

const userSchema = mongoose.userSchema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true,
    },
    image:{
        type: String
    }
},{timestamps: true});

export const User = mongoose.model("User", userSchema);