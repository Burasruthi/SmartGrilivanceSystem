import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios  from 'axios'
import './ComplaintDetails.css'

const ComplaintDetails = () => {
    const {id}=useParams()
    const [data, setData]=useState({})
    const [department, setDepartment]=useState("")

    useEffect(()=>{
        axios.get(`http://localhost:8080/getComplaints/${id}`)
        .then((response)=>{
            console.log(response)
            setData(response.data)
        })
    },[id])

    function complaintDepartment(event){
        event.preventDefault()
        axios.put(`http://localhost:8080/updateComplaint/${id}?department=${department}`)
        .then((response)=>{
            if(response.data==="success"){
                alert(`assigned to ${department}`)
            }
            else{
                alert("assigned failed")
            }
        })
    }

    function handleDepartment(e){
        
        setDepartment(e.target.value)
    }
  return (
    <>
   
    <div className='info'>
        <h1>Complaint Details</h1>
        <div className='complaint-details'>
            <div className='aboutComplaint'>
                <h2>problem: {data.subject}</h2>
                <span>Description: {data.description}</span><br/>
                <i>Category: {data.category}</i>
                <h4>Urgency: {data.urgency}</h4>
            </div>
            <div>
                <img src={data.image} alt='image'/>
            </div>
        </div>
      
     
    </div>
    <div className='assign'>
        <h1>Complaint Assignment</h1>
        <form onSubmit={complaintDepartment}>
            <select value={department} name='department' onChange={handleDepartment}>
                <option value="">Assign to Department</option>
                <option value="Water Department">Water Department</option>
                <option value="Road Department">Road Department</option>
                <option value="Street Department">Street Department</option>
            </select>
            <input type='Submit' value="Assign"/>
        </form>
    </div>
     </>
  )
}

export default ComplaintDetails