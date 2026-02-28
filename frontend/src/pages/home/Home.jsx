import React from 'react'
import SideBar from '../../components/sidebar/SideBar'
import MessageContainer from '../../components/messages/MessageContainer'

const Home = () => {
  return (
    <div 
        className='flex sm:h-[450px] md:h-[550px] rounded-lg overflow-hidden bg-clip-padding bg-gray-400 backdrop-blur-lg backdrop-filter bg-opacity-0'>
        <SideBar/>
        {/* <MessageContainer/> */}
        <MessageContainer/>
    </div>
  )
}

export default Home