import "./Navbar.css";
import nayelogo from "../assets/logo-AVLW2LLWZkI8v845.avif";

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo-section">
        <img src={nayelogo} alt="NayePankh Logo" className="logo" />
      </div>

      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a href="#certifications">Our Certifications</a></li>
        <li><a href="#recognition">News Paper Recognition</a></li>
        <li><a href="#education">Education</a></li>
        <li>
          <button className="donate-btn">Donate</button>
        </li>
      </ul>
    </nav>
  );
}