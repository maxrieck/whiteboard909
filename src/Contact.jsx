import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {

    const navigate = useNavigate()


  return (
    <div>
         {isSigned ? "This is my home!" : 'Welcome' }
         {isSigned}
        <button onClick={() => navigate('/home')}>Sign In</button>


    </div>
  )
}

export default Contact