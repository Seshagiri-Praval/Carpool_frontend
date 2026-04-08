import React from "react";
import "../Styles/Dashboard.css";
import { useNavigate } from "react-router-dom";

 function Dashboard() {
  const navigate=useNavigate();

  function handleBooking(){
    navigate("/ride")
  }
  function handleRegister(){
     navigate("/registervehicle")
  }

  return (
    <div className="dashboard">
      <nav className="dash-nav">
        <h1>RideShare</h1>
        <button className="logout-btn">Logout</button>
      </nav>
      <div className="welcome">
        <h2>Welcome Back USER</h2>
        <p>What would you like to do today?</p>
      </div>
      <div className="ride-container">
        <div className="booking-container">
          <h3>Book a Ride</h3>
          <p>Find available rides near you and travel easily.</p>
          <button className="btn primary" onClick={handleBooking}>Book Now</button>
        </div>
        <div className="register-container">
          <h3>Register Vehicle</h3>
          <p>Add your vehicle and start earning by sharing rides.</p>
          <button className="btn secondary" onClick={handleRegister}>Register</button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;