import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Admin.css'
import { Link } from 'react-router-dom'
import { Chart, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js'
import { Doughnut, Bar } from 'react-chartjs-2'
import { CSVLink } from "react-csv";


Chart.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title)

const Admin = () => {
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])

  //for csv
  const headers = [
  { label: "ID", key: "id" },
  { label: "Complaint ID", key: "compid" },
  { label: "Problem", key: "subject" },
  { label: "Category", key: "category" },
  { label: "Urgency", key: "urgency" },
  { label: "Status", key: "status" },
  { label: "Department", key: "department" },
  { label: "Submitted Time", key: "submittedTime" }
];


  useEffect(() => {
    axios.get("http://localhost:8080/getComplaints")
      .then((response) => {
        setData(response.data)
        setFilteredData(response.data)
        
        response.data.forEach((item) => {
        if (item.submittedTime && !isNaN(new Date(item.submittedTime))) {  //1.checking if no is not empty 2. not is not a number -true
          const submittedDate = new Date(item.submittedTime);
          //console.log(submittedDate)
          const today = new Date();
          //console.log(today)
          const daysPassed = (today - submittedDate) / (1000 * 60 * 60 * 24); //milliseconds for one day
          console.log(daysPassed)
          if(daysPassed >7 && item.status!=="Resolved" && item.status !== "Escalation"){
            axios.put(`http://localhost:8080/updateStatus/${item.id}?status=Escalation`)
          }}
        })
      })
  }, [])

  //setting the color accounding to urgency
  function filterByStatus(value) {
    if (value === "All"){
       setFilteredData(data)
    }
    else {
      setFilteredData(data.filter((item) => item.status === value))
    }
  }

  // Complaint status counts
  const resolvedCount = data.filter((i) => i.status === "Resolved").length
  const pendingCount = data.filter((i) => i.status === "Pending").length
  const processCount = data.filter((i) => i.status === "In Process").length
  const escalationCount = data.filter((i) => i.status === "Escalation").length

  // Urgency counts
  const high = data.filter((i) => i.urgency === "high").length
  const medium = data.filter((i) => i.urgency === "medium").length
  const low = data.filter((i) => i.urgency === "low").length

  // Doughnut chart
  const doughnutData = {
    labels: ['High', 'Medium', 'Low'],
    datasets: [{
      label: 'Complaint Urgency',
      data: [high, medium, low],
      backgroundColor: ['#e53935', '#fbc02d', '#43a047'],
      borderColor: ['#fff'],
      borderWidth: 2,
    }]
  }

  const doughnutOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'right' },
      title: { display: true, text: 'Complaint Urgency Overview' },
    },
  }

  // Department data for bar chart
  const waterDept = data.filter((i) => i.department === "Water Department").length
  const roadDept = data.filter((i) => i.department === "Road Department").length
  const streetDept = data.filter((i) => i.department === "Street Department").length
  
  //bar chart
  const barData = {
    labels: ['Water Dept', 'Road Dept', 'Street Light'],
    datasets: [{
      label: 'Complaints by Department',
      data: [waterDept, roadDept, streetDept],
      backgroundColor: ['#42a5f5', '#ab47bc', '#ffca28'],
      borderColor: ['#fff'],
      borderWidth: 2,
      borderRadius: 8,
    }]
  }

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Department-wise Complaints' },
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } }
    }
  }
 



  return (
    <div className='admin'>
      <div className='status-count'>
        <div className='resolved'><span>Resolved</span><p>{resolvedCount}</p></div>
        <div className='pending'><span>Pending</span><p>{pendingCount}</p></div>
        <div className='process'><span>Process</span><p>{processCount}</p></div>
        <div className='escalation'><span>Escalation</span><p>{escalationCount}</p></div>
      </div>
      <div className="csv-section">
  <h3>Download Department-wise CSV</h3>

  <CSVLink 
    data={data.filter(item => item.department === "Water Department")}
    headers={headers}
    filename="water_department_complaints.csv"
    className="csv-btn"
  >
    Download Water Dept CSV
  </CSVLink>

  <CSVLink 
    data={data.filter(item => item.department === "Road Department")}
    headers={headers}
    filename="road_department_complaints.csv"
    className="csv-btn"
  >
    Download Road Dept CSV
  </CSVLink>

  <CSVLink 
    data={data.filter(item => item.department === "Street Department")}
    headers={headers}
    filename="street_light_department_complaints.csv"
    className="csv-btn"
  >
    Download Street Light Dept CSV
  </CSVLink>
</div>
      <div className='charts'>
        <div className='chart-container doughnut'>
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
        <div className='chart-container bar'>
          <Bar data={barData} options={barOptions} />
        </div>
      </div>

      <div className='btn'>
        <button onClick={() => filterByStatus("All")}>All</button>
        <button onClick={() => filterByStatus("In Process")}>In Process</button>
        <button onClick={() => filterByStatus("Pending")}>Pending</button>
        <button onClick={() => filterByStatus("Resolved")}>Resolved</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>Complaint Id</th>
            <th>Problem</th>
            <th>Category</th>
            <th>Problem picture</th>
            <th>Urgency</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id}>
              <td>{item.compid}</td>
              <td>{item.subject}</td>
              <td>{item.category}</td>
              <td><img src={item.image} alt='img' /></td>
              <td >{item.urgency}</td>
              <td>{item.status}</td>
              <td><Link to={`/admin/Complaintdetails/${item.id}`}>View Details</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export default Admin
