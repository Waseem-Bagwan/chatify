import React from 'react'
import { IoSearchSharp } from "react-icons/io5";

const SearchInput = () => {
  return (
    <div className='flex gap-2 '>
        <input 
          type="text" 
          placeholder='Search...' 
          className='input input-bordered rounded-full pl-3' 
        />

        {/* M'I missing type=sumbit check */}
        <button className='btn btn-circle text-white bg-sky-500'>
            <IoSearchSharp className='size-5 outline-none'/>
        </button>
    </div>
  )
}

export default SearchInput