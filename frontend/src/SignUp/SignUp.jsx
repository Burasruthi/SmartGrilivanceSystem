import React, { useState } from 'react'
import './Signup.css'
import { Link } from 'react-router-dom'
import axios from 'axios'

const SignUp = () => {
    const [username, setUsername]=useState("")
    const [password, setPassword]=useState("")
    const [email, setEmail]=useState("")
    const [confirmPassword, setConfirmPassword]=useState("")
    const [message, setMessage]=useState("")

    const handleUser=(e)=>{
        setUsername(e.target.value)
    }
    const handlePassword=(e)=>{
        setPassword(e.target.value)
    }
    const handleConfirmPassword=(e)=>{
        setConfirmPassword(e.target.value)
    }
    const handleEmail=(e)=>{
        setEmail(e.target.value)
    }
    function handleSubmit(event){
        event.preventDefault()
        if(password === confirmPassword){
            setMessage("")
            axios.post("http://localhost:8080/addSignup",
               { username, password ,email},
               { headers: { "Content-Type": "application/json" } } 
               

            )
            .then((response)=>{
                if(response.data==="register"){
                    alert("Register Successfull")
                    localStorage.setItem("userEmail", email);
                    setUsername("")
                    setPassword("")
                    setConfirmPassword("")
                    setEmail("")
                }
                else{
                    alert("Account already exists")
                }
            })
        }
        else{
            setMessage("password doesn't match")
        }
    }

  return (
    <div className='signup'>
        <form onSubmit={handleSubmit}>
            <h3>Sign Up</h3>
            <input type='email' placeholder='Enter Email' name='email' value={email} onChange={handleEmail}/>
            <input type='text' placeholder='enter username' name='username' value={username} onChange={handleUser}/><br/>
            <input type='password' placeholder='enter password' name='password' value={password} onChange={handlePassword}/><br/>
            <input type='password' placeholder='confirm password' name='confirmPassword' value={confirmPassword} onChange={handleConfirmPassword}/><br/>
            <p style={{color:"red", marginBottom:"-2px"}}>{message}</p>
            <input type='submit'/>
            <p>Already register <Link to="/login">LogIn</Link></p>
        </form>
    </div>
  )
}

export default SignUp