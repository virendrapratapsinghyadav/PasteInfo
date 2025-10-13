import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import apiError from "../utils/apiError.js";
import apiResponse from "../utils/apiResponse.js";
import UserModel from "../models/user.models";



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

export { signUp, login };
