import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    fullName:{
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        unique: true,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minLength: 6,
    },
    gender: {
        type: String,
        enum: ['male','female','other'],
        required:true
    },
    profilePic:{
        type: String,
        default: ""
    }
}, { timestamps: true })

const User = mongoose.model('User',userSchema)

export default User
