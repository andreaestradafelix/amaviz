import { useState } from "react";
import { Link } from "react-router-dom";
import '../styles/navbar.css';



export default function Navbar() {

    return (

        <div className="nav-container">
            <nav className="nav">
                <Link to="/"><img className="nav-logo" src="/public/logoamaviz.png" alt="logo"></img></Link>
                <div className="nav-link">
                    <Link to="/menu">Servicios</Link>
                    <Link to="/about">Acerca de</Link>
                    <Link to="/faqs">FAQs</Link>
                </div>

            </nav>
        </div>

    );
}
