import { useContext } from "react";
import '../Styles/Home.css'
import { NavLink } from "react-router-dom";
import { LoginContext } from "../App";

export default function Home() {
    const LoginDataContext = useContext(LoginContext);
    return (
        <>
            <div className="home-container">
                <section className="hero">
                    <div className="hero-text">
                        <h2>Share Your Ride, Save More</h2>
                        <p>
                            Join our smart carpooling platform. Register your vehicle or book a ride easily and travel smarter every day.
                        </p>

                        <div className="buttons">
                            {LoginDataContext?.isLogin == false && <NavLink to='/login' className="navlink"><button className="btn btn-primary">Login</button></NavLink>}
                            <NavLink to='/signup' className="navlink"><button className="btn btn-primary">Signup</button></NavLink>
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
        </>
    )
}