import React from 'react'
import Conversation from './Conversation'
import useGetConversations from '../../hooks/useGetConversations'
import { getRandomEmoji } from '../../utils/emoji'

const Conversations = () => {
  const { loading ,conversations } = useGetConversations()
  // console.log(`Conversation: ${conversation}`)
  console.log("Conversation :" , conversations)
  return (
    <div className='flex flex-col py-2 overflow-auto'>
      {conversations.map((conversation,idx) => (
        <Conversation
          key={conversation._id}
          conversation={conversation}
          emoji={getRandomEmoji()}
          // logic to not add divder line at end of last conversation person
          lastIdx={idx === conversations.length - 1}
        />
      ))}

      {loading ? <span className='loading loading-spinner'></span> : null }        
    </div>
  )
}

export default Conversations