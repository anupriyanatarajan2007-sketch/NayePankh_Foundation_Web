import "./Footer.css";
import nayelogo from "../assets/logo-AVLW2LLWZkI8v845.avif";

import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-logo">

          <img src={nayelogo} alt="logo" />

          <h2>NayePankh Foundation</h2>

          <p>
            Empowering lives through education,
            social welfare and community development.
          </p>

        </div>

        <div className="footer-contact">

          <h3>Contact Us</h3>

          <p>
            <FaMapMarkerAlt />
            Uttar Pradesh, India
          </p>

          <p>
            <FaPhoneAlt />
            +91 XXXXX XXXXX
          </p>

          <p>
            <FaEnvelope />
            info@nayepankh.com
          </p>

        </div>

        <div className="footer-social">

          <h3>Follow Us</h3>

          <div className="social-icons">

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaYoutube />
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
            >
              <FaTwitter />
            </a>

          </div>

        </div>

      </div>

      <hr />

      <div className="copyright">

        © 2026 NayePankh Foundation | All Rights Reserved.

      </div>

    </footer>
  );
}