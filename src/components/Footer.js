import React from "react";
import logo from "../assets/thematic_logo.png";
import { FaYoutube, FaSpotify, FaFacebookF, FaTwitter, FaInstagram, FaTiktok } from "react-icons/fa";
import "./Footer.css";

const Footer = () => (
  <footer className="footer">
    <div className="footer-left">
      <img src={logo} alt="Thematic Logo" className="footer-logo" />
      <p className="footer-desc">The inspired creative exchange<br />Made with love in LA</p>
      <div className="footer-social">
        <FaYoutube />
        <FaSpotify />
        <FaFacebookF />
        <FaTwitter />
        <FaInstagram />
        <FaTiktok />
      </div>
      <p className="footer-youtube">Developed with <strong>YouTube</strong></p>
    </div>

    <div className="footer-center">
      <a href="Error.html">How It Works</a>
      <a href="Error.html">About Us</a>
      <a href="Error.html">Core Features</a>
      <a href="Error.html">Affiliate Program</a>
    </div>

    <div className="footer-right">
      <a href="Error.html">Help Center</a>
      <a href="Error.html">Privacy & Terms</a>
      <a href="Error.html">Contact Us</a>
    </div>
  </footer>
);

export default Footer;
