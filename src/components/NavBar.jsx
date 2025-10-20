import React from "react";
import encabezado from "../assets/encabezado.jpg";
import CartWidget from "./CartWidget";
import "../App.css";

const NavBar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={encabezado} alt="FitFem logo" className="logo" />
      </div>

      <ul className="navbar-links">
        <li><a href="#">Calzas</a></li>
        <li><a href="#">Remeras</a></li>
        <li><a href="#">Tops</a></li>
        <li><a href="#">Zapatillas</a></li>
      </ul>

      <div className="navbar-cart">
        <CartWidget />
      </div>
    </nav>
  );
};

export default NavBar;
