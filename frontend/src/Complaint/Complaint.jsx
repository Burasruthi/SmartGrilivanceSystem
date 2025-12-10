import React, { useState } from 'react'
import './Complaint.css'
import axios from 'axios'

const Complaint = () => {
    const [data, setData]=useState({
        subject:"",
        description:"",
        category: "",
        urgency: "",
        compid:""
    })

    const [file, setFile]=useState(null)

   const email= localStorage.getItem("userEmail")
    const handleInput=(e)=>{
        console.log(e.target.value)
        setData({...data,[e.target.name]:e.target.value})
    }
    const handleFile=(e)=>{
        setFile(e.target.files[0])
    }
    function handleSubmit(event){
        event.preventDefault()
        const formData=new FormData()
        formData.append("subject",data.subject)
        formData.append("description",data.description)
        formData.append("category", data.category)
        formData.append("urgency",data.urgency)
        formData.append("compid",data.compid)
        formData.append("file",file)

         if (email) {
        formData.append("email", email);
        console.log(email)
        }
    

        axios.post("http://localhost:8080/addComplaint", formData)
        .then((response)=>{
            if(response.data==="success"){
                alert("submitted sucessfully")
                setData({
                    subject:"",
                    description:"",
                    category:"",
                    urgency:"", 
                    compid:""
                })
                setFile(null)
            }
            else{
                alert("submition failed")
            }
        })
    }
    function handleReset(){
        setData({
            subject:"",
            description:"",
            category: "",
            urgency: ""
        })
        setFile(null)
    }
  return (
    <div className='complaint'>
     
        <form onSubmit={handleSubmit}>
            <h3>Submit Complaint</h3>
            <input type='text' name='compid' value={data.compid} placeholder='please enter complaint id' onChange={handleInput}/><br/>
            <input type='text' name='subject' value={data.subject} placeholder='enter subject' onChange={handleInput}/><br/>
            <textarea placeholder='Description' name="description" value={data.description} cols={48} rows={5} onChange={handleInput}/><br/>
            <select name="category" value={data.category} className="select-field" onChange={handleInput}>
                <option value="">Select Category</option>
                <option value="Water Issue">Water Issue</option>
                <option value="Road Issue">Road Issue</option>
                <option value="Street Light Problem">Street Light Problem</option>
                <option value="Drainage Problem">Drainage Problem</option>
            </select><br/>
            <select name='urgency' value={data.urgency} onChange={handleInput}>
                <option value="">Select Urgency</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
            <input type='file' name='file' onChange={handleFile}/>
            <button className='btn1'>Submit</button>
            <button className='btn2'type='button' onClick={handleReset}>Reset</button>
          
        </form>
      
    </div>
  )
}

export default Complaint