import { useState } from "react"
import { createContext, NavLink } from "react-router-dom"

export default function Navbar() {
    const [isLogin, setIsLogin] = useState<boolean>(false)
    return (
        <div className="navbar-container">
            <div className="logo"></div>
            <div className="nav-links-container">
                {isLogin == false && <NavLink to='/signup'>Signup</NavLink>}
                {isLogin == false ?
                    <NavLink to='/login'>Login</NavLink> :
                    <NavLink to='/profile'>Profile</NavLink>
                }
            </div>
        </div>
    )
}