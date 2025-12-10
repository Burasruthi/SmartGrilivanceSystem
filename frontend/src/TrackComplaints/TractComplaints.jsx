import { useState } from 'react'
import './TrackComplaints.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const TractComplaints = () => {
  const navigate=useNavigate()
  const [compid, setCompid]=useState("")
  function handleCompId(e){
    setCompid(e.target.value)
  }
  function handleSubmit(event){
    event.preventDefault()
    axios.get(`http://localhost:8080/trackcomplaint/${compid}`)
    .then((response)=>{
      if(response.data){
        navigate("/trackComplaintById", { state: response.data });
      }
      else{
        alert("complaint does not exists with this id")
      }
    })
  }

  return (
    <div>
      <form className='track-form' onSubmit={handleSubmit}>
        <h1>Track Complaint </h1>
        <span>You can track your complaint by entering Complanit Id</span><br/>
        <input type='text' placeholder='enter complaint id' name='compid' value={compid} onChange={handleCompId}/>
        <input type='submit'/>
      </form>
    </div>
  )
}

export default TractComplaints