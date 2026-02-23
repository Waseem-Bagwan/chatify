import jwt from 'jsonwebtoken'
import { ENV } from '../configs/env.js'
import User from '../models/user.model.js'

const protectRoute = async (req,res,next) => {
    try {
        const token = req.cookies.jwt

        if(!token){
            return res.status(401).json({
                error: "Unauthorized Access - No Token Provided"
            })
        }

        console.log({token})

        const decodeToken = jwt.verify(token,ENV.JWT_SECRET_KEY)

        console.log({ decodeToken })

        if(!decodeToken){
            res.status(401).json({
                error: "Unauthorized Access - Invalid or expire Token"
            })
        }

        const user = await User.findById(decodeToken.userId).select("-password");

        console.log({user})

        if(!user){
            return res.status(401).json({
                error: "User not found"
            })
        }

        req.user = user
        console.log(req.user)
        next()
    } catch (error) {
        console.log(`Error in protectRoute middleware ${error.message}`);
        res.status(500).json({
            error: "Internal server error"
        })
    }
}

export default protectRoute