import jwt from 'jsonwebtoken'
import { ENV } from '../configs/env.js'

export const generateTokenAndSetCookies = (userId,res) => {
    const token = jwt.sign({userId},ENV.JWT_SECRET_KEY,{
        expiresIn: "15d"
    })

    res.cookie("jwt",token,{
        maxAge: 15 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "strict",
        secure: ENV.NODE_ENV !== "development"
    })

}

export default generateTokenAndSetCookies