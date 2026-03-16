import User from "../models/user.model.js";
import bcryptjs from 'bcryptjs'
import generateTokenAndSetCookies from "../utils/generateJwtToken.js";
import { ENV } from "../configs/env.js";

export const signup = async (req,res) => {
    const { fullName , username , password ,confirmPassword , gender } = req.body
    try {
        if(!fullName || !username || !password || !confirmPassword || !gender){
            return res.status(400).json({
                message: 'All fields are required',
                missingField: [
                    !fullName && 'FullName',
                    !username && 'Username',
                    !password && 'password',
                    !confirmPassword && 'confirm-password',
                    !gender && 'gender'
                ].filter(Boolean)
            })
        }

        const userName = await User.findOne({ username })

        if(userName){
            return res.status(400).json({
                error: "Username is already exist"
            })
        }

        if(password.length < 6){
            return res.status(400).json({
                error: "Password must be at least 6 character"
            });
        }

        if(password !== confirmPassword){
            return res.status(400).json({
                error: "Password don't match"
            });
        }   

        const boyProfilePic = `https://avatar.iran.liara.run/public/boy?username=${username}`
        const girlProfilePic = `https://avatar.iran.liara.run/public/girl?username=${username}`

        const genderBasePic = gender === 'male' ? boyProfilePic : girlProfilePic

        // const girlProfilePics = `https://avatar.iran.liara.run/public/${gender}?username=${username}`


        const saltRound = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(password,saltRound) 

        const user = new User({
            fullName,
            username,
            password: hashedPassword,
            gender,
            profilePic: genderBasePic

        })

        generateTokenAndSetCookies(user._id,res)
        await user.save();

        res.status(201).json({
            message: "New user created successfully",
            userDetails:{
                ...user._doc,
                password:'********'        
            }
        })

    } catch (error) {
        console.log(`Error in signup controller: ${error}`);
        res.status(500).json({
            Error : "Internal server error"
        });
    }
}

export const login = async (req,res) => {
    const { username , password } = req.body
    try {
        if(!username || !password){
            return res.status(400).json({
                error: "All flieds are required"
            });
        }

        const user = await User.findOne({ username })
        
        if(!user){
            return res.status(400).json({
                error: "Invalid username and password"
            })
        }

        const isValidPassword = await bcryptjs.compare(password,user.password)

        if(!isValidPassword){
            return res.status(400).json({
                error: "Invalid username and password"
            })
        }

        generateTokenAndSetCookies(user._id,res)

        res.status(201).json({
            success: true,
            message: "Successfully login",
            _id: user._id,
			fullName: user.fullName,
			username: user.username,
			profilePic: user.profilePic,    
        })
    } catch (error) {
        console.log(`Error in login controller: ${error}`)
        res.status(500).json({
            error: "Internal server error"
        });
    }
}

export const logout = async (req,res) => {
    try {
        const cookieOptions = {
            httpOnly: true,
            sameSite: "strict",
            secure: ENV.NODE_ENV !== "development"
        } 
        res.clearCookie("jwt",cookieOptions)

        //alternate way of doing it 
        /*
            res.clearCookie("jwt","", { maxAge: 0 })
        */
       
        res.status(200).json({
            message: "successfully logout "
        })
        
    } catch (error) {
        console.log(`Error in logout controller: ${error}`)
        res.status(500).json({
            error: "Internal server error"
        })
    }
}

export const isLoggedIn = async (req,res) => {
    try {
        res.status(200).json({
            user: req.user
        })
    } catch (error) {
        console.log(`Error in isLoggedIn controller: ${error}`)
        res.status(500).json({
            error: "Internal server error"
        })
    }
}
