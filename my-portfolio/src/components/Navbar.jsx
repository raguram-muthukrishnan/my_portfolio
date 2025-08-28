import React from 'react';
import './Navbar.css';

const Navbar = ({ scrollProgress }) => {
  return (
    <div className="navbar">
      <div className="navbar-left-section">
        <div className="navbar-logo">
          <span></span>
          <span></span>
        </div>
      </div>
      <div className="navbar-separator"></div>
      <div className="navbar-main-section">
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        ></div>
        <div className="navbar-main-content">
          <div className="navbar-links-container">
            <a href="#">WHO I AM</a>
            <a href="#">THE LAB</a>
            <a href="#">THE SKETCH</a>
            <a href="#">THE REALM</a>
          </div>
        </div>
      </div>
      {/* This is the new invisible spacer */}
      <div className="navbar-right-spacer"></div>
    </div>
  );
};

export default Navbar;