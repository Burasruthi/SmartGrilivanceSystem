
import { Route, Routes } from 'react-router-dom';
import './App.css';
import Login from './Login/Login';
import Complaint from './Complaint/Complaint';
import Navbar from './Navbar/Navbar';
import SubmitComplaint from './SubmitComplaint/SubmitComplaint';
import TractComplaints from './TrackComplaints/TractComplaints';
import Admin from './Admin/Admin';
import SignUp from './SignUp/SignUp';
import Home from './Home/Home';
import ComplaintDetails from './ComplaintDetails/ComplaintDetails';
import DepartmentLogin from './DepartmentLogin/DepartmentLogin';
import WaterOfficer from './WaterOfficer/WaterOfficer';
import RoadOfficer from './RoadOfficer/RoadOfficer';
import StreetLight from './StreetLight/StreetLight';
import TrackCompById from './TrackCompById/TrackCompById';

function App() {
  return (
    <div className="App">
      <Navbar/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/submit' element={<SubmitComplaint/>}/>
      <Route path='/complaint' element={<Complaint/>}/>
      <Route path='/track' element={<TractComplaints/>}/>
      <Route path='/admin' element={<Admin/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/signup' element={<SignUp/>}/>
      <Route path={'/admin/Complaintdetails/:id'} element={<ComplaintDetails/>}/>
      <Route path='/departmentlogin' element={<DepartmentLogin/>}/>
      <Route path='/water' element={<WaterOfficer/>}/>
      <Route path='/road' element={<RoadOfficer/>}/>
      <Route path='/streetLight' element={<StreetLight/>}/>
      <Route path='/trackComplaintById'element={<TrackCompById/>}/>
     </Routes>
    </div>
  );
}

export default App;
