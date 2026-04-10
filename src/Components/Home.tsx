import Navbar from "./Navbar"
import { createContext, useState } from "react";
import { type ILoginContext } from "../types/CarPool";
import '../Styles/Home.css'
import { NavLink } from "react-router-dom";

export const LoginContext = createContext<ILoginContext | null>(null);
export default function Home() {
    const [isLogin, setIsLogin] = useState<boolean>(false)
    return (
        <>
            <LoginContext.Provider value={{ isLogin, setIsLogin }}>
                {/* <Navbar /> */}
                <div className="home-container">
                    <section className="hero">
                        <div className="hero-text">
                            <h2>Share Your Ride, Save More</h2>
                            <p>
                                Join our smart carpooling platform. Register your vehicle or book a ride easily and travel smarter every day.
                            </p>

                            <div className="buttons">
                                {/* <button className="btn primary"> */}
                                    {isLogin==false && <NavLink to='/login' className="navlink"><button className="btn btn-primary">Login</button></NavLink>}
                                {/* </button> */}
                                {/* <button className="btn secondary"> */}
                                    <NavLink to='/signup' className="navlink"><button className="btn btn-primary">Signup</button></NavLink>
                                {/* </button> */}
                            </div>
                        </div>

                        <img
                            src="https://cdn-icons-png.flaticon.com/512/744/744465.png"
                            alt="car"
                            className="hero-img"
                        />
                    </section>
                    <section className="features">
                        <h2>Why Choose Us?</h2>

                        <div className="cards">
                            <div className="card">
                                <h3>Easy Booking</h3>
                                <p>Book rides in just a few clicks with a simple interface.</p>
                            </div>

                            <div className="card">
                                <h3>Earn Money</h3>
                                <p>Register your vehicle and earn by sharing rides.</p>
                            </div>

                            <div className="card">
                                <h3>Eco Friendly</h3>
                                <p>Reduce traffic and pollution with shared rides.</p>
                            </div>
                        </div>
                    </section>
                </div>
            </LoginContext.Provider>
        </>
    )
}