import React, { useState } from 'react'

const User = () => {
    const[login, setLogin] = useState(false);
  return (
    <div>
      {
        login? (
            <div>
                Call getProfile from backend
            </div>    
        ) :
        (
            <div className='border p-1 items-center justify-end'>
                <div onClick='' className='bg-blue-300 w-fit p-1 m-1 rounded'><button>SignUp</button></div>
                <div onClick='' className='bg-blue-300 w-fit p-1 m-1 rounded'><button>Login</button></div>
            </div>
        )
      }
    </div>
  )
}

export default User
