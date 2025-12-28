import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";

export const verifyJWT = asyncHandler(async(req, _, next) => {
  try {
    const tokenFromCookie = req.cookies?.accessToken;
    const tokenFromHeader = req.header("Authorization")?.replace("Bearer ","");
    const token = tokenFromCookie || tokenFromHeader;

    // Dev-only logging to help debug why tokens may be missing in local setups
    if (process.env.NODE_ENV !== "production") {
      console.log("verifyJWT: tokenFromCookie=", !!tokenFromCookie, "tokenFromHeader=", !!tokenFromHeader);
    }

    if(!token){
      throw new ApiError(401, "Unautorized Request");
    }

    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    const user = await User.findById(decodedToken?._id).select("-password -refreshToken");

    if(!user){
      throw new ApiError(401, "Invalid Access Token");
    }

    req.user = user;
    next();
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid access token");
  }
})