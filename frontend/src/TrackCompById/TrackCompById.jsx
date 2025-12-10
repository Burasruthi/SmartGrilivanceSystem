import React, { useEffect, useState } from 'react'
import './Track.css'
import { useLocation } from "react-router-dom";
import axios from "axios";



const TrackCompById = () => {
    const [message, setMessage]=useState("");
    const location = useLocation();
    const [rating, setRatingStar]=useState(0);
    const [feedback,setFeedback]=useState("")
    const data = location.state;
 
   
    useEffect(()=>{
        const ele1=document.getElementById("status1")
        const ele2=document.getElementById("status2")
        if(data.status==="Pending"){
            ele1.style.backgroundColor="blue"
            ele1.style.color="white"
            ele1.style.borderColor="blue"
        }
        else if(data.status=="Resolved"){
            ele1.style.backgroundColor="blue"
            ele1.style.color="white"
            ele1.style.borderColor="blue"

            ele2.style.backgroundColor="blue"
            ele2.style.color="white"
            ele2.style.borderColor="blue"
        }
        else if(data.status=="Escalation"){
            setMessage("Moved to Escalation, we will solve it soon!")
        }
    },[])

    function setRating(value){
        setRatingStar(value)
    }
    function handleText(e){
        console.log(e.target.value)
        setFeedback(e.target.value)
    }
    function submitFeedback(){
       const body = {
        compid: data.compid, 
        rating: rating,
        feedback: feedback
    };

    axios.post("http://localhost:8080/feedback", body)
    .then((response) => {
        if (response.data === "success") {
            alert("Feedback submitted");
            setRating(0)
            setFeedback(" ")
        } else {
            alert("Failed to submit");
        }
    })
    .catch((err) => {
        console.log(err);
        alert("Error submitting feedback");
    });
    }
  return (
   <>
    <div className='status'>
        <div>
        <div>
            <div className='message'>
                <h1>{message}</h1>
            </div>
            <div className='status-1'>
                <img src='https://www.svgrepo.com/show/10119/process.svg' className='img1' alt='image'/>
                <div className='info1'>
                    <h2>IN PROCESS</h2>
                    <span>Complaint Submitted <br/>by User,</span><br/>
                    <span>{data.submittedTime.toString()}</span>
                </div>
             </div>
             <h1 id='status1'></h1>
        </div>
        <div className='sta'>
            <div className='status-2'>
                <img src='https://png.pngtree.com/png-clipart/20190630/original/pngtree-vector-search-icon-png-image_4142418.jpg' className='img2' alt='image'/>
                <div className='info2'>
                    <h2>UNDER REVIEW</h2>
                    <span>Assigned to the city <br/>maintenance team for<br/>inspection </span>
                </div>
            </div>
            <h3 id='status2'></h3>
        </div>
        <div className='status-3'>
            <img src='https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Pictogram_resolved.svg/1024px-Pictogram_resolved.svg.png' className='img3' alt='image'/>
            <div className='info3'>
                <h2>RESOLVED</h2>
                <span>Issue fixed by the <br/>{data.department}</span>
            </div>
        </div>
    </div>
  
    <div className='feedback'>
       {data.status === "Resolved" && (
        <>
        <div className="feedback-box">
        <h3>Rate Your Experience</h3>
        <div className="rating" id='rate'>
    <span 
        className={rating >= 1 ? "star selected" : "star"} 
        onClick={() => setRating(1)}
    >★</span>

    <span 
        className={rating >= 2 ? "star selected" : "star"} 
        onClick={() => setRating(2)}
    >★</span>

    <span 
        className={rating >= 3 ? "star selected" : "star"} 
        onClick={() => setRating(3)}
    >★</span>

    <span 
        className={rating >= 4 ? "star selected" : "star"} 
        onClick={() => setRating(4)}
    >★</span>

    <span 
        className={rating >= 5 ? "star selected" : "star"} 
        onClick={() => setRating(5)}
    >★</span>
</div>

        <textarea placeholder="Write your feedback..." value={feedback} onChange={(e)=>handleText(e)}/>
        <button onClick={submitFeedback}>Submit Feedback</button>
        </div>
        </>
    )}
    </div>
    </div>
    </>
  )
}

export default TrackCompById