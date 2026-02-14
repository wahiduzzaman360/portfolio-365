import React from "react";
import { FaInstagram } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";
import { FaGithubSquare } from "react-icons/fa";
import { SiGmail } from "react-icons/si";



const Contact = () => {
  return (
    <>
      <div className="container contact" id="contact">
        <h1>Contact me</h1>
        <div className="contact-icon">
          <a href="https://www.youtube.com/watch?v=cWYKs1pu6s4&t=15s" className="items ">
            <FaInstagram className="icons" />
          </a>
          <a href="https://www.youtube.com/watch?v=cWYKs1pu6s4&t=15s" className="items ">
            <CiFacebook className="icons" />
          </a>
          <a href="https://www.youtube.com/watch?v=cWYKs1pu6s4&t=15s" className="items ">
            <CiLinkedin className="icons" />
          </a>
          <a href="https://www.youtube.com/watch?v=cWYKs1pu6s4&t=15s" className="items ">
            <CiTwitter className="icons" />
          </a>
          <a href="https://www.youtube.com/watch?v=cWYKs1pu6s4&t=15s" className="items ">
            <FaGithubSquare className="icons" />
          </a>
          <a href="https://www.youtube.com/watch?v=cWYKs1pu6s4&t=15s" className="items ">
            <SiGmail className="icons" />
          </a>
        </div>
      </div>
    </>
  );
};

export default Contact;
