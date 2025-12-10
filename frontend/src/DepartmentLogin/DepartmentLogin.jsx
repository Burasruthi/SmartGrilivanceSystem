import React, { useState } from 'react'
import './DepartmentLogin.css'
import { useNavigate } from 'react-router-dom'

const DepartmentLogin = () => {
  const [department, setDepartment]=useState("")
  const navigate =useNavigate()

  const handleDepartemnt=(e)=>{
    console.log(e.target.value)
    setDepartment(e.target.value)
  }

  function handleDepartmentLogin(event){
    event.preventDefault()
    if(department === "water"){
      navigate("/water")
    }
    else if(department ==="road"){
      navigate("/road")
    }
    else if(department==="streetlight"){
      navigate("/streetlight")
    }
  }

  return (
    <div className='department'>
      <form onSubmit={handleDepartmentLogin}>
        <h1>Department Login</h1>
        <label>Select department</label><br/>
        <select name='department' value={department} onChange={handleDepartemnt}>
          <option value="">Select departemnt</option>
          <option value="water">Water departemnt</option>
          <option value="road">Road departemnt</option>
          <option value="streetlight">StreetLight departemnt</option>
        </select><br/>
        <label>Username</label><br/>
        <input type='text' placeholder='Enter username'/><br/>
        <label>Password</label><br/>
        <input type='password' placeholder='Enter password'/><br/>
        <input type='submit' value="login"/>
      </form>
    </div>
  )
}

export default DepartmentLogin
