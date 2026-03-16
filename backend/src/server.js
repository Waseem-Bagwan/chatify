import path from 'path'
import express from 'express'
import cookieParser from 'cookie-parser'
import { ENV } from './configs/env.js'

import authRoute from './routes/auth.route.js'
import userRoute from './routes/user.route.js'
import { connectDB } from './configs/db.js'
import messageRoute  from './routes/message.route.js'
import { app, server } from './socket/socket.js'

const __dirname = path.resolve()

app.use(express.json())
app.use(cookieParser())

app.use('/api/auth',authRoute)
app.use('/api/message',messageRoute)
app.use('/api/users',userRoute)

app.use(express.static(path.join(__dirname, "../frontend/dist")))

app.get("*",(req,res) => {
    res.sendFile(path.join(__dirname, "frontend" , "dist" , "index.html"))
})


server.listen(ENV.PORT,() => {
    connectDB()
    console.log(`Server up and running on PORT ${ENV.PORT}`)
})