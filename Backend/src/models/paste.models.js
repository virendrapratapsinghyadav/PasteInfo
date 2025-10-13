import mongoose from "mongoose";

const pasteSchema = mongoose.Schema({
    tiltle:{
        type: String,
        required: true
    },
    description:{
        type: String,
        required: true
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: User
    }
},{timestamps: true});


export const Paste = mongoose.model("Paste", pasteSchema);