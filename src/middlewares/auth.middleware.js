import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";


export const verifyJWT = asyncHandler(async(req, _, next) =>{
    try {
        // get the token from user cookie
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");
        if(!token){
            throw new ApiError(401, "Unauthorized Request")
        }
        // Verify that the token was signed with your secret and hasn't expired
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
    
        // find user
        const user = await User.findById(decodedToken?._id)
        .select("-password -refreshToken") // removed some unnecessary details
        if(!user) {
            throw new ApiError(401, "Invalid access token")
        }
    
        req.user = user  // user is local variable so as soon as next reaches user get disappear so here we pass user into req body and next passes this to logout controller
        next()
    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid access token from catch")
    }

})