import { useNavigate } from "react-router-dom"
import { toast, ToastContainer } from "react-toastify";
import '../styles/Dashboard.css'

export default function Logout(){
    const navigate=useNavigate();
    function handleCanel(){
        navigate(-1);
    }
    function handleLogout(){
        toast.success("Logout done succesfully",{autoClose:1500,position:"top-right"})
        setTimeout(()=>{navigate("/")},2000)
    }
    return(
        
        <div className="logout-container">
            <div>
            <h3>Hi,User</h3>
            <p>Are you Sure!!!</p>
            <button className="btn btn-secondary" onClick={handleCanel}>No</button>
            <button className="btn btn-danger" onClick={handleLogout}>Yes</button>
            </div>
            <ToastContainer/>
        </div>
        
    )
}