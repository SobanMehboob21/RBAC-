import axios from "axios";
import React, { useState, useEffect } from "react";

const PendingCheck = () => {
  const [requests, setRequests] = useState([]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://localhost:3000/api/request/get-requests",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      setRequests(res.data);
    } catch (error) {
      console.log("Error fetching data", error);
    }
  };

 // 1. Ensure the function receives the id
const AcceptData = async (userId:any) => { 
  try {
    const token = localStorage.getItem("token");
    
    // Check if userId actually exists before sending
    if (!userId) {
      console.error("No User ID found for this request");
      return;
    }

    const res = await axios.patch(
      "http://localhost:3000/api/request/accepting-requests",
      { userId: userId }, // This sends { userId: "..." } to req.body
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    
    console.log("Success:", res.data);
    fetchData(); // Refresh the list after accepting
  } catch (error:any) {
    console.log("Error details:", error.response?.data);
  }
};


  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>Admin: Pending Manager Requests</h1>
      <div className="container">
        {requests.length === 0 ? (
          <p>No pending requests</p>
        ) : (
          requests.map((item: any) => (
            
            <div
              className="card"
              key={item._id}
              style={{
                border: "1px solid #ccc",
                margin: "10px",
                padding: "10px",
              }}
            >
              <div className="details">
                <p>
                  <strong>Name:</strong> {item.name}
                </p>
                <p>
                  <strong>Objective:</strong> {item.objective}
                </p>
                <p>
                  <strong>Message:</strong> {item.message}
                </p>
              </div>
              <div className="card_btn">
             <button onClick={() => AcceptData(item.applicantId)}>Accept</button>
                <button>Reject</button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default PendingCheck;
