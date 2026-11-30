import React from 'react'
import '../Styles/LandingStyle.css'

function Header() {
  return (
    <header className= "header">
        <div className="header__logo">
            <img src='src\assets\logo.webp' alt="Logo" className="header__logo-image" />
        </div>
        <div className="header__com">
           <h1>ShopmyLittleBow</h1>
        </div>
        <div className="header__admin">
            <button className="header__admin-button">Admin</button>
        </div>
        
    </header>
  )
}

export default Header