import React, { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    if (page === "home") {
      return (
        <div className="content">
          <h1>Welcome to Home</h1>
          <p>This is a beautiful React website 🚀</p>
        </div>
      );
    } else if (page === "about") {
      return (
        <div className="content">
          <h1>About Us</h1>
          <p>We create awesome web applications using React.</p>
        </div>
      );
    } else if (page === "contact") {
      return (
        <div className="content">
          <h1>Contact Us</h1>
          <p>Email: example@gmail.com</p>
        </div>
      );
    }
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">MySite</h2>
        <ul className="nav-links">
          <li onClick={() => setPage("home")}>Home</li>
          <li onClick={() => setPage("about")}>About</li>
          <li onClick={() => setPage("contact")}>Contact</li>
        </ul>
      </nav>

      {/* Page Content */}
      {renderPage()}
    </div>
  );
}

export default App;