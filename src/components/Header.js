import React from "react";
import logo from "../assets/Cinechafa.png"; 

function Header() {
  return (
    <header className="header">
      <img 
        src={logo} 
        alt="Cine Chafa Logo" 
        className="logo"
      />
    </header>
  );
}

export default Header;
