import "../Styles/Dashboard.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { useContext } from "react";
import { LoginContext } from "../App";
import { CarpoolUrls, CarpoolRoutes } from "../constants/carpoolurls";

export default function Dashboard() {
  const navigate = useNavigate();
  const userData = useContext(LoginContext);
  console.log(userData?.isLogin, userData?.user)

  function handleBooking() {
    navigate(CarpoolRoutes.ride)
    // navigate("/maps")
  }

  function handleRegister() {
    navigate(CarpoolRoutes.vehicleRegister)
  }

  function handleHistory() {
    try {
      console.log(userData?.user);
      axios.get(`https://localhost:7050/getrides/${userData?.user}`)
        .then(res => {
          if (res.data) {
            console.log(res.data, res.status, res.statusText);
            navigate(CarpoolRoutes.myrides, { state: res.data });
          }
        })
        .catch(error => {
          if (error.response && error.status == 404) {
            console.log(error.response);
            toast.error("No Booking yet. Start your jounrey", { autoClose: 1500, position: "top-right" })
          }
        })
    }
    catch (error) {
     toast.error("No Booking yet. Start your jounrey", { autoClose: 1500, position: "top-right" })
      console.log(error)
    }
  }

  function handleLogout() {
    navigate(CarpoolRoutes.logout)
  }

  return (
    <div className="dashboard">
      <nav className="dash-nav">
        <h1>RideShare</h1>
        <div className="d-flex gap-3 align-items-center">
          {/* <NavLink to="/profile" className="profile-link"><button className="btn btn-info">Profile</button></NavLink> */}
          <button className="btn  btn-danger" onClick={handleLogout}>Logout</button>
        </div>
      </nav>
      <div className="welcome">
        <h2>Welcome Back {userData?.user?.split("@")[0]}</h2>
        <p>What would you like to do today?</p>
      </div>
      <div className="ride-container">
        <div className="booking-container">
          <h3>Book a Ride</h3>
          <p>Find available rides near you and travel easily.</p>
          <button className="btn btn-outline-primary" onClick={handleBooking}>Book Now</button>
        </div>
        <div className="register-container">
          <h3>Register Vehicle</h3>
          <p>Add your vehicle and start earning by sharing rides.</p>
          <button className="btn btn-outline-primary" onClick={handleRegister}>Register</button>
        </div>
        <div className="ride-history-container">
          <h3>Get My Rides</h3>
          <p>Explore your Past rides and know favourite place.</p>
          <button className="btn btn-outline-primary" onClick={handleHistory}>Get My Rides</button>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}
