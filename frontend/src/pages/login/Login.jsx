import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import useLogin from '../../hooks/useLogin'

const Login = () => {
    const [userCred, setuserCred] = useState({
        username: '',
        password: ''
    })

    const { loading, login } = useLogin()

    const handleSubmite = async (e) => {
        e.preventDefault()
        await login(userCred)
    }
  return (
    <div className='flex flex-col items-center justify-center min-w-96 mx-auto'>
        <div className='w-full p-6 shadow-md rounded-lg bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0'>
        
        <h1 className='text-3xl font-semibold text-center text-gray-300'>
            Login
            <span className='pl-2 text-blue-500'>Chatify</span>
        </h1>
        <form onSubmit={handleSubmite}>
            <div>
                <label className='label p-2'>
                    <span className='text-base label-text'>Username</span>
                </label>
                <input 
                    type="text" 
                    placeholder="Enter username" 
                    className="input input-bordered w-full h-10" 
                    value={userCred.username}
                    onChange={(e) => setuserCred({...userCred,username: e.target.value})}
                />
            </div>

            <div>
                <label className='label p-2'>
                    <span className='text-base label-text'>Password</span>
                </label>
                <input 
                    type="password" 
                    placeholder="Enter password" 
                    className="input input-bordered w-full h-10" 
                    value={userCred.password}
                    onChange={(e) => setuserCred({...userCred, password: e.target.value})}
                />

            </div>

            <Link 
              to={'/signup'}
              className='text-sm hover:underline hover:text-blue-600 mt-2 inline-block'
            >
                {"Don't"} have an acount
            </Link>

            <div>
                <button 
                    className='btn btn-block btn-sm mt-2'
                    disabled={loading}
                >
                    {loading ? <span className='loading loading-spinner'></span> : "Login" }
                </button>
            </div>
        </form>
        
        </div>

        
    </div>
  )
}

export default Login