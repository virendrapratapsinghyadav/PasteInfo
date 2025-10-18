import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import apiError from "../utils/apiError.js";
import apiResponse from "../utils/apiResponse.js";
import UserModel, { User } from "../models/user.models.js";
import PasteModel from "../models/paste.models.js"



//Helper: Generate access and refresh tokens
const generateToken = (payload)=>{
    const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET,{expiresIn:'7d'});
    const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET,{expiresIn:'15m'});
    return {accessToken, refreshToken};
}

// Helper: Set JWT cookies
const setTokenCookies = (res, accessToken, refreshToken) => {
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
    maxAge: 15 * 60 * 1000,
  });
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

//SignUp controller
const signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await UserModel.findOne({ email });

    if (user) {
      throw new apiError(400, "User already exists");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new UserModel({ name, email, password: hashedPassword });
    const savedUser = await newUser.save();

    //Tokens
    const tokens = generateToken({email: savedUser.email, name: savedUser.name});
    savedUser.refreshToken = refreshToken;
    await savedUser.save();

    //Send Jwt as HttpOnly cookie:
    setTokenCookies(res, tokens.accessToken, tokens.refreshToken);

    res.status(201).send(
      new apiResponse(
        201,
        {
          user: {
            id: savedUser._id,
            name: savedUser.name,
            email: savedUser.email,
          },
          accessToken,
          refreshToken,
        },
        "Signup Successfully"
      )
    );
  } catch (error) {
    throw new apiError(500, "SignUp failed");
  }
};

//Login controller
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user) {
      throw new apiError(404, "User not found");
    }
    const isPassword = await bcrypt.compare(password, user.password);
    if (!isPassword) {
      throw new apiError(400, "Invalid password");
    }

    //Tokens
    const tokens = generateToken({email: savedUser.email, name: savedUser.name});
    savedUser.refreshToken = refreshToken;
    await savedUser.save();

    //Send Jwt as HttpOnly cookie:
    setTokenCookies(res, tokens.accessToken, tokens.refreshToken);

    res.status(200).send(
      new apiResponse(
        200,
        {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
          },
          accessToken,
          refreshToken
        },
        "LoggedIn Successfully"
      )
    );
  } catch (error) {
    throw new apiError(500, "Login failed");
  }
};

//Logout controller
const logout = async(req, res)=>{
    UserModel.findByIdAndUpdate(
        req.user._id,
        {
            $set:{
                refreshToken: undefined
            }
        }
    )
    const options = {
        httpOnly: true,
        secure: true,
        sameSite: "Strict"
    }

    res.status(200)
    .clearCookie()
    .json(new apiResponse(200,{},"User logged out"))
}

//Get Profile controller
const getProfile =async(req, res)=>{
  try {
    const user =  await UserModel.findById(req.user._id).selecct("-password -refreshToken");
    if(!user){
      throw new apiError(404, "User not found");
    }
    const totalPastes = await PasteModel.countDocuments({user: req.user._id});

    res.status(200).json(
      new apiResponse(200,
        {
          user:{
            name: user.name,
            email: user.email,
            totalPastes,
          },
        },
        "User profile retrieved successfully"
      )
    );
  } catch (error) {
    throw new apiError(500, "Failed to retrieve user profile.")
  }
}


export { signUp, login, logout, getProfile };
