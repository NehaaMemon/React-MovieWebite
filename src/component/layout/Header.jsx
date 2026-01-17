import { useState } from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  // Beginner friendly: active tab track karne ke liye state
  const [activeTab, setActiveTab] = useState(" ");

  return (
    <nav className="navbar">
      <div className="logo">Movie<span>Store</span></div>
      <ul className="nav-links">
        <li>
          <NavLink
            to="/"
            onClick={() => setActiveTab("home")}
            className={activeTab === "home" ? "active" : ""}
          >Home</NavLink>
        </li>
        <li>
          <a href="#movies"
             onClick={() => setActiveTab("movies")}
             className={activeTab === "movies" ? "active" : ""}
          >Movies</a>
        </li>
        <li>
          <a href="#about"
             onClick={() => setActiveTab("about")}
             className={activeTab === "about" ? "active" : ""}
          >About</a>
        </li>
        <li>
          <a href="#contact"
             onClick={() => setActiveTab("contact")}
             className={activeTab === "contact" ? "active" : ""}
          >Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Header;
