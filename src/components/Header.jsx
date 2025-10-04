import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Header ( ) {

    const [activated, setActivated] = useState(false)

    function HandleActivated () {
        setActivated(!activated)
    }
    return (
        <>
            <nav className="navBar">
                <NavLink to="/" className={({ isActive }) => (isActive ? "activated" : "")}>Home</NavLink>
                <NavLink to="/feed" className={({ isActive }) => (isActive ? "activated" : "")}>Feed</NavLink>
                <NavLink to="/dashboard" className={({isActive})=>(isActive ? "activated" : "")}>Dashboard</NavLink>
                <NavLink to="/auth" className={({ isActive }) => (isActive ? "activated" : "")}>Sign Up/In</NavLink>
            </nav>
        </>
    )
}