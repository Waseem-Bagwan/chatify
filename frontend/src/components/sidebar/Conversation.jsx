import React from 'react'
import useConversation from '../../store/useConversation'
import { useSocketContext } from '../../context/SocketContext'

const Conversation = ({conversation,lastIdx,emoji}) => {
  console.log(conversation.profilePic)
  const { selectedConversation ,  setSelectedConversation } = useConversation()
  const isSelected = selectedConversation?._id === conversation._id
  const { onlineUsers } = useSocketContext()

  const isOnline = onlineUsers.includes(conversation._id)

  console.log({selectedConversation,isSelected})

  return (
    <>
        <div className={`flex gap-2 items-center rounded hover:bg-sky-500 ${isSelected ? 'bg-sky-500' : '' } p-2 py-1 cursor-pointer `}
          onClick={() => setSelectedConversation(conversation)}
        >
          
          <div className={`avatar ${isOnline ? 'online' : ''}`}>
            <div className='w-12 rounded-full '>
              <img 
                src={conversation.profilePic} 
                alt="user avatar" 
              />
            </div>
          </div>

          <div className='flex flex-col flex-1'>
            <div className='flex justify-between gap-3 '>
              <p className='font-bold text-gray-200'>{conversation.fullName}</p>
              <span className='text-xl'>{emoji}</span>
            </div>
          </div>

          
        </div>
        <div>

        </div>
        {/* logic */}
        {!lastIdx && <div className='divider my-0 py-0 h-1'/>}
    </>
  )
}

export default Conversation