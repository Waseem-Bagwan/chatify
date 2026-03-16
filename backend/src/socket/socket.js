import { Server } from 'socket.io'
import http from 'http'
import express from 'express'

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
    cors:{
        origin: ["http://localhost:4001"],
        methods:["GET","POST"]
    }
} )

export const getReceiverSocketId = (receiverId) => {
    return userSocketMap[receiverId]
}

const userSocketMap = {}

io.on("connection", (socket) => {
    console.log('New user has connected',socket.id)
    
    const userId = socket.handshake.query.userId

    if(userId != "undefined") userSocketMap[userId] = socket.id
    

    //will send events to all connected clients , i guess here we only sending the user who is online and sending the id of them who logged In user
    io.emit("getOnlineUsers", Object.keys(userSocketMap))


    socket.on("disconnect", () => {
        console.log("user disconnect", socket.id)
        //when user disconnect we will delete the user from userSocketMap 
        delete userSocketMap[userId]
        io.emit("getOnlineUser",Object.keys(userSocketMap))
    })

    
})

export { app , io , server }