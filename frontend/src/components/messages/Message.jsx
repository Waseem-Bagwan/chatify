import React from 'react'
import useGetmessages from '../../hooks/useGetmessages'
import { useAuthContext } from '../../context/AuthContext'
import useConversation from '../../store/useConversation'
import { extractTime } from '../../utils/extractTime'

const Message = ({message}) => {

  const { authUser } = useAuthContext();
  const { selectedConversation } = useConversation();
  const fromMe = message.senderId === authUser._id;
  const profilePic = fromMe ? authUser.profilePic : selectedConversation?.profilePic;
  const bubbleBgColor = fromMe ? 'bg-blue-500' : '';
  const formateDate = extractTime(message.createdAt)
  const chatClassName = fromMe ? 'chat-end' : 'chat-start';
  const shakeClass = message.shouldShake ? 'shake' : ''

  return (
    <div className={`chat ${chatClassName}`}>
        <div className='chat-image avatar'>
           <div className='w-10 rounded-full '>
             <img src={profilePic} alt="user pic" />
           </div>
        </div>
        <div className={`chat-bubble ${bubbleBgColor} ${shakeClass} text-white`}>
            {message.message}
        </div>
        <div className="chat-footer opacity-50">{formateDate}</div>
    </div>
  )
}

export default Message