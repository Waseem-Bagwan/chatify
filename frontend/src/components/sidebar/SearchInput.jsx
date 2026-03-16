import React ,{ useState } from 'react'
import { IoSearchSharp } from "react-icons/io5";
import useConversation from '../../store/useConversation';
import useGetConversations from '../../hooks/useGetConversations';
import toast from 'react-hot-toast';

const SearchInput = () => {

  const [search, setSearch] = useState('') 

  const { setSelectedConversation } = useConversation()
  const { conversations } = useGetConversations()

  const handleSumbit = (e) => {
    e.preventDefault()
    if(!search) return;

    if(search.length < 3){
      return toast.error('Search term must be at least than 3 charcaters long')
    }

    const conversation = conversations.find((c) => c.fullName.toLowerCase().includes(search.toLowerCase()))

    if(conversation){
      setSelectedConversation(conversation)
      setSearch('')
    }else{
      toast.error('User not found')
    }

  }

  return (
    <form onSubmit={handleSumbit} className='flex gap-2 '>
        <input 
          type="text" 
          value={search}
          placeholder='Search...' 
          className='input input-bordered rounded-full pl-3' 
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* M'I missing type=sumbit check */}
        <button className='btn btn-circle text-white bg-sky-500'>
            <IoSearchSharp className='size-5 outline-none'/>
        </button>
    </form>
  )
}

export default SearchInput