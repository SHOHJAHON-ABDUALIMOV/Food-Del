import React from "react";
import "./Footer.css";
import { assets_images } from "../../assets/frontend_assets/assets";
const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets_images.logo} alt="footer-logo" />
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.Lorem Ipsum has been industry's standard dummy text ever
            since the 1500s, when an unknown printer took a gallery of type and
            scrambled it to make a type specimen book.
          </p>
          <div className="footer-social-icons">
            <img src={assets_images.facebook_icon} alt="facebook" />
            <img src={assets_images.twitter_icon} alt="twitter" />
            <img src={assets_images.linkedin_icon} alt="linkedin" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+1-212-456-7890</li>
            <li>contact@tomato.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">Copyright 2024 &copy; Tomato.com - All Right Reserved.</p>
    </div>
  );
};

export default Footer;
