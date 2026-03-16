import React, { useEffect, useRef } from 'react'
import Message from './Message'
import useGetmessages from '../../hooks/useGetmessages'
import MessageSkeleton from '../skeletons/MessageSkeleton'
import useListenMessages from '../../hooks/useListenMessages'

const Messages = () => {
  const { messages , loading  } = useGetmessages()
  console.log('Messages : ',messages);
  useListenMessages()
  const lastMessageRef = useRef()

  useEffect(() => {
    lastMessageRef.current?.scrollIntoView({ behavior : 'smooth'})
  },[messages])
  
  return (
    <div className='px-4 flex-1 overflow-auto'>
      {!loading && messages.length > 0 && 
        messages.map((message) => (
          <div  
            ref={lastMessageRef}
            key={message._id}
          >
              <Message
                message={message}
              />
          </div>
        ))
      }
      {loading && [...Array(3)].map((_,idx) => <MessageSkeleton key={idx} /> )}

      {!loading && messages.length === 0 && (
        <p className='text-center'>Send a message to start the conversation</p>
      )}
        {/* <Message/>
        <Message/>
        <Message/>
        <Message/>
        <Message/>
        <Message/>
        <Message/>
        <Message/>
        <Message/>
        <Message/> */}

    </div>
  )
}

export default Messages