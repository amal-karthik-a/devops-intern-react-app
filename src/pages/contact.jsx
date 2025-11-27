import React from "react";
import { FaLinkedin, FaGithub, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaSchool } from "react-icons/fa";
import "./../styles/contact.css";

function Contact() {
  return (
    <div className="con-main">

      <div className="con-cards">

        <div className="con-card">

          <FaLinkedin className="con-icon" id="lnkdln" />
          <h3>LinkedIn</h3>
          <p>Amal Karthik A</p>
          <a href="https://linkedin.com/in/amal-karthik-a-nxtwave" target="_blank">
            linkedIn/amal-karthik-a-nxtwave
          </a>
        </div>

        <div className="con-card">
          <FaGithub className="con-icon" />
          <h3>GitHub</h3>
          <p>AmalKarthikA</p>
          <a href="https://github.com/amal-karthik-a" target="_blank">
            github.com/amal-karthik-a
          </a>
        </div>

        <div className="con-card">
          <FaPhoneAlt className="con-icon" id="phn" />
          <h3>Phone</h3>
          <p>+91 6282575490</p>
        </div>

        <div className="con-card">
          <FaEnvelope className="con-icon" id="email" />
          <h3>Email</h3>
          <p>amal.karthik2026@gmail.com</p>
        </div>

        <div className="con-card" >
          <FaSchool className="con-icon" id="clg" />
          <h3>College</h3>
          <p>FISAT, Angamaly, Kerala, India</p>
        </div>

        <div className="con-card">
          <FaMapMarkerAlt className="con-icon" id="loc" />
          <h3>House</h3>
          <p>Mankavu P O, calicut 673007</p>
        </div>

      </div>
    </div>
  );
}

export default Contact;