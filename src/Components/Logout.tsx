import { useNavigate } from "react-router-dom"
import { toast, ToastContainer } from "react-toastify";
import { useContext } from "react";
import { LoginContext } from "../App";
import '../styles/Dashboard.css'
import '../styles/MyRide.css'
import { RemoveItem } from "../constants/LocalStorage";

export default function Logout() {
    const LoginState = useContext(LoginContext);
    const navigate = useNavigate();

    function handleCanel() {
        navigate(-1);
    }

    function handleLogout() {
        toast.success("Logout done succesfully", { autoClose: 1000, position: "top-right" })
        LoginState?.setIsLogin(false);
        RemoveItem("user");
        setTimeout(() => { navigate("/") }, 1500)
    }

    return (
        <div className="logout-container">
            <div className="p-3 logout">
                <h3>Hey,User</h3>
                <p>Are you Sure to Logout!!!</p>
                <button className="btn btn-secondary" onClick={handleCanel}>No</button>
                <button className="btn btn-danger" onClick={handleLogout}>Yes</button>
            </div>
            <ToastContainer />
        </div>
    )
}