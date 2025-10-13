
//This middleware is used in private access routes only like when already loggedIn

import jwt from "jsonwebtoken";
import { apiError } from "../utils/apiError.js";
import { apiResponse } from "../utils/apiResponse.js";

const verifyAccessToken = (req, res, next) => {
  const token = req.cookies.accessToken;
  if (!token) {
    throw new apiError(404, "token not found");
  }

  try {
    const decode = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    throw new apiError(400, "Wrong token")
  }
};

export {verifyAccessToken}

