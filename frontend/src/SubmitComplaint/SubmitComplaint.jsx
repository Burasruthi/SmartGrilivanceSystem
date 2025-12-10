import './SubmitComplaint.css'
import { Link } from 'react-router-dom'
const SubmitComplaint = () => {
  return (
    <div className='types'>
        <div className='about'>
            <h3>Submit Complaint</h3>
            <p>Choose how you want to submit your complaint</p>
        </div>
        <div className='cards-types'>
        <div className='cards'>
            <img src='https://cdn-icons-png.freepik.com/512/8428/8428718.png' alt='public'/>
            <h4>Public Complaint</h4>
            <p>Submit complaint with your details</p>
            <button><Link className='link' to="/login">Sign In</Link></button>
        </div>
        <div className='cards1'>
            <img src='https://png.pngtree.com/png-clipart/20231220/original/pngtree-spy-icon-anonymous-photo-png-image_13890051.png' alt='anonymous'/>
            <h4>Anonymous Complaint</h4>
            <p>Submit complaint without your details</p>
            <button><Link className='link' to="/complaint">Continue as anonymous</Link></button>
        </div>
        </div>
    </div>
  )
}

export default SubmitComplaint