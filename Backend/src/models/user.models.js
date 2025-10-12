import mongoose from 'mongoose'


const userSchema = mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String, 
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password:{
        type: String ,
        required: [true,'Password is required']
    },
    profile:{
        type: string
    }
})

export const User = mongoose.model("User", userSchema);