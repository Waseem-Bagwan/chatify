import Conversation from "../models/conversation.model.js"
import Message from "../models/message.model.js"


export const sendMessage = async (req,res) => {
    try {
        const { message } = req.body;
        const senderId = req.user._id
        const { id: receiverId } = req.params

        //looking for chaters'
        let conversation = await Conversation.findOne({
            participants:{ $all : [ senderId , receiverId ]}
        })

        //create participants if not exist
        if(!conversation){
            conversation = await Conversation.create({
                participants: [ senderId , receiverId ]
            })
        }

        //creating the msg 
        const newMessage = new Message({
            senderId,
            receiverId,
            message,
        })

        //if it successfully created then gonna push inside the msg arr
        if(newMessage){
            conversation.message.push(newMessage._id)
        }

        // saving them parallely 
        await Promise.all([conversation.save(), newMessage.save()])

        res.status(201).json({
            message: `message sent successfully ${message}`
        })

    } catch (error) {
        console.log(`Error in send-message controller: ${error.message}`)
        res.status(500).json({
            error: "Internal server error"
        })
    }
}

export const getMessages = async (req,res) => {
    try {
        const { id: userChatsId } = req.params
        const senderId = req.user._id 

        const conversation = await Conversation.findOne({
            participants: { $all : [ senderId , userChatsId]}
        }).populate('message','message')
        

        if(!conversation){
            return res.status(200).json([])
        }

        const messages = conversation.message

        res.status(200).json({
            data: messages,
            inRoom: conversation.participants
        })

    } catch (error) {
        console.log(`Error in get messages controller: ${error}`)
        res.status(500).json({
            error: "Internal server error"
        })
    }
}

export const getUsers = async (req,res) => {
    
}