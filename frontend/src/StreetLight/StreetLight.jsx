import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './streetlight.css';

const StreetLight = () => {
  const department = "Street Department";
  const [data, setData] = useState([]);
  const [statusMap, setStatusMap] = useState({});
  const [imageMap, setImageMap] = useState({});

  // Fetch complaints for Street Department
  useEffect(() => {
    axios
      .get(`http://localhost:8080/getComplaint?department=${encodeURIComponent(department)}`)
      .then(response => setData(response.data))
      .catch(err => console.error("Error fetching streetlight complaints:", err));
  }, []);

  // Store selected image
  const handleImageChange = (id, file) => {
    setImageMap(prev => ({
      ...prev,
      [id]: file,
    }));
  };

  // Update status + upload solved image
  const handleStatusSubmit = async (id, event) => {
    event.preventDefault();
    const newStatus = event.target.status.value;

    try {
      // Update status
      await axios.put(`http://localhost:8080/updateStatus/${id}?status=${newStatus}`);

      // Upload solved image if Resolved
      if (newStatus === "Resolved" && imageMap[id]) {
        const formData = new FormData();
        formData.append("file", imageMap[id]);

        await axios.post(`http://localhost:8080/uploadSolvedImage/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      // Re-fetch updated data so solvedImage appears
      const updated = await axios.get(
        `http://localhost:8080/getComplaint?department=${encodeURIComponent(department)}`
      );
      setData(updated.data);

      alert("Status Updated Successfully!");
    } catch (err) {
      console.error("Error updating streetlight complaint:", err);
    }
  };

  return (
    <div className="water">
      {data.map(item => (
        <div key={item.id} className="details">

          <div className="left">
            <h1>{item.id}</h1>
            <h3>{item.compid}</h3>
            <h2>{item.category}</h2>
            <p className="urgency">{item.urgency}</p>
            <span>{item.description}</span>

            <form
              className="status-form"
              onSubmit={e => handleStatusSubmit(item.id, e)}
            >
              <label>Status :</label>

              <select
                name="status"
                defaultValue={item.status}
                onChange={(e) =>
                  setStatusMap(prev => ({
                    ...prev,
                    [item.id]: e.target.value,
                  }))
                }
              >
                <option value="In Process">In Process</option>
                <option value="Pending">Pending</option>
                <option value="Resolved">Resolved</option>
              </select>

              {/* Show upload only when status is Resolved */}
              {(statusMap[item.id] || item.status) === "Resolved" && (
                <div className="upload-box">
                  <label>Upload Solved Image:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleImageChange(item.id, e.target.files[0])
                    }
                  />
                </div>
              )}

              <button type="submit">Submit</button>
            </form>
          </div>

          <div className="img">
            {/* Complaint Image */}
            {item.image && (
              <div className="images">
                <label>Complaint Image</label>
                <img src={item.image} alt="Complaint" />
              </div>
            )}

            {/* Solved Image */}
            {item.solvedImageBase64 && (
              <div className="images">
                <label>Solved Image</label>
                <img src={item.solvedImageBase64} alt="Solved" />
              </div>
            )}
          </div>

        </div>
      ))}
    </div>
  );
};

export default StreetLight;
