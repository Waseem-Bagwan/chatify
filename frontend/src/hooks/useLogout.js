import { useState } from 'react'
import { useAuthContext } from '../context/AuthContext'
import toast from 'react-hot-toast'

const useLogout = () => {

  const [loading, setloading] = useState(false)
  const { setAuthUser } = useAuthContext()
  
  const logout = async () => {
    setloading(true)
    try {
        const res = await fetch('/api/auth/logout',{
            method:"POST",
            headers: { "content-type": "Application/json"}
        })

        const data = await res.json()
        console.log(data)

        if(data.error){
           throw new Error(data.error)
        }
        //after removing the user from browser store 
        localStorage.removeItem("chat-user")
        //reseting the value of user to null after successfully logout
        setAuthUser(null)
    } catch (error) {
        toast.error(error.message)
    }finally{
      setloading(false  )
    }
  }

  return { loading , logout }
}

export default useLogout