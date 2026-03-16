import express from 'express'
import cookieParser from 'cookie-parser'
import { ENV } from './configs/env.js'
import authRoute from './routes/auth.route.js'
import userRoute from './routes/user.route.js'
import { connectDB } from './configs/db.js'
import messageRoute  from './routes/message.route.js'
import { app, server } from './socket/socket.js'


app.use(express.json())
app.use(cookieParser())

app.get('/api/chat',(req,res) => {
    res.status(200).json({
        message: "Welcome to Chatify"
    })
})

app.use('/api/auth',authRoute)
app.use('/api/message',messageRoute)
app.use('/api/users',userRoute)



server.listen(ENV.PORT,() => {
    connectDB()
    console.log(`Server up and running on PORT ${ENV.PORT}`)
})