import React, { useState } from 'react'
import { BsSend } from "react-icons/bs";
import useSendMessage from '../../hooks/useSendMessage';

const MessageInput = () => {
  const [message, setmessage] = useState('')
  const { loading , sendMessage } = useSendMessage()

  // console.log(message)

  const handleSubmite = async (e) => {
    e.preventDefault()
    if(!message) return
    await sendMessage(message)
    setmessage('')
  }
  return (
    <form className='px-4 my-3' onSubmit={handleSubmite}>
        <div className='w-full relative'>
            <input 
              value={message}
              type="text" 
              className='border text-sm w-full rounded-lg p-2.5 bg-gray-700 border-gray-600 text-white'
              placeholder='Send a message'  
              onChange={(e) => setmessage(e.target.value)}
            />
        <button type='submit' disabled={loading} className='absolute inset-y-0 end-0 flex items-center pe-3'>
            {loading ? <span className='loading loading-spinner'></span> : <BsSend className='size-6 text-white'/> }
        </button>
        </div>

    </form>
  )
}

export default MessageInput