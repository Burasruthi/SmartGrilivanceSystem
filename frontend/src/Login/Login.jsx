
import { useState } from 'react'
import './Login.css'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const navigate=useNavigate()
  const [data, setData]=useState({
    username:"",
    password:""
  })

  const handleInput=(e)=>{
    console.log(e.target.value)
    setData({...data,[e.target.name]:e.target.value})
  }

  function handleSubmit(event){
    event.preventDefault()
    axios.post("http://localhost:8080/addLogin",data)
    .then((response)=>{
      if(response.data==="success"){
        alert("login success")
        navigate("/complaint")
        setData({
          username:"",
          password:""
        })
      }
      else if(response.data === "invalid"){
        alert("password doesnt match")
      }
      else{
        alert("new user create account")
      }
    })
  }

  return (
    <div className='loginF'>
        <form onSubmit={handleSubmit}>
          <h3>Login</h3>
            <label>Enter Username</label><br/>
            <input type='text' id='username' placeholder='enter username' name="username" value={data.username} onChange={handleInput}/><br/>
            <label>Password</label><br/>
            <input type='password' id='password' placeholder='enter password' name="password" value={data.password}  onChange={handleInput}/><br/>
            <span><Link>Forget Password</Link></span><br/>
            <input type='submit' value="login"/>
            <p>New User <Link to="/signup">Create Account</Link></p>
        </form>
    </div>
  )
}

export default Login