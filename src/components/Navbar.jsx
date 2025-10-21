import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [showProducts, setShowProducts] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showWhatWeDo, setShowWhatWeDo] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <img src="https://i.ibb.co/M2MPjs1/pinkmoon-logo-enhanced.png" alt="pinkmoon-logo" height="90px" />
      </div>
      <ul className="nav-links">
        <li>Home</li>

        <li
          onMouseEnter={() => setShowProducts(true)}
          onMouseLeave={() => setShowProducts(false)}
        >
          Products ▾
          {showProducts && (
            <ul className="dropdown">
              <li>pEstate</li>
              <li>Clock24</li>
              <li>uLearn</li>
              <li>pInventory</li>
              <li>pGlobal</li>
              <li>xPertmile</li>
            </ul>
          )}
        </li>

        <li>Who we are</li>

        <li
          onMouseEnter={() => setShowWhatWeDo(true)}
          onMouseLeave={() => setShowWhatWeDo(false)}
        >
          What we do ▾
          {showWhatWeDo && (
            <ul className="dropdown">
              <li>Cloud Services</li>
              <li>Data Analytics</li>
              <li>Data Engineering</li>
              <li>Artificial Intelligence</li>
              <li>QA/Software Testing</li>
              <li>Web & Mobile Applications</li>
              <li>Production Support</li>
              <li>DevOps and Platform Migration</li>
            </ul>
          )}
        </li>

        <li>Contact us</li>

        <li
          onMouseEnter={() => setShowAbout(true)}
          onMouseLeave={() => setShowAbout(false)}
        >
          About ▾
          {showAbout && (
            <ul className="dropdown">
              <li>Leadership</li>
              <li>Careers</li>
              <li>Internships</li>
              <li>Learning</li>
              <li>Customer Review</li>
              <li>Collaboration</li>
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
