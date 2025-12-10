import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {

  function handleLogout(){
    localStorage.clear("userEmail")
  }


  return (
    <div className='navbar'>
        <div className='left'>
            <h2>Resolve IT</h2>
            <p>Smart Grievance & Feedback System</p>
        </div>
        <div className='navlinks'>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/submit">Submit Complaint</Link></li>
                <li><Link to="/track">Track Complaint</Link></li>
                <li><Link to="/admin">Admin</Link></li>
                <li><Link to="/departmentlogin">Department Login</Link></li>
                <li><button onClick={handleLogout}>Logout</button></li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar