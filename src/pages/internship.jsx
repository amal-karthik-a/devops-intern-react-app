import React from "react";
import { 
  FaEye, 
  FaDownload, 
  FaBuilding, 
  FaClock, 
  FaTools, 
  FaCheckCircle 
} from "react-icons/fa";

import "./../styles/Internship.css";
import offerLetter from "./../assets/devops_intern.pdf";

function Internship() {
  return (
    <div className="internship-wrapper">

      {/* MAIN CARD */}
      <div className="main-card">

        {/* LEFT SECTION */}
        <div className="left-section">
          <h3 className="section-title">Task to Complete</h3>

          <div className="pdf-box">
            <iframe 
              src={offerLetter} 
              title="Offer Letter"
              className="pdf-preview"
            ></iframe>
          </div>

          <div className="pdf-buttons">
            <a href={offerLetter} target="_blank" rel="noopener noreferrer">
              <FaEye className="pdf-btn" title="Open Full View" />
            </a>

            <a href={offerLetter} download>
              <FaDownload className="pdf-btn" title="Download" />
            </a>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="right-section">
          <h3 className="section-title">Internship Details</h3>

          <div className="detail-row">
            <FaBuilding className="detail-icon" />
            <p><strong>Company:</strong> Cognifyz Technologies</p>
          </div>

          <div className="detail-row">
            <FaTools className="detail-icon" />
            <p><strong>Domain:</strong> DevOps / React Development</p>
          </div>

          <div className="detail-row">
            <FaClock className="detail-icon" />
            <p><strong>Duration:</strong> 1 Month</p>
          </div>

          <div className="detail-row">
            <FaCheckCircle className="detail-icon" />
            <p><strong>Status:</strong> Ongoing</p>
          </div>
        </div>

      </div>

      {/* STEPS CARD BELOW */}
      <div className="steps-card">
        <h3 className="steps-title">Steps to Accomplish the Task</h3>

        <ul className="steps-list">

          <li>Install Node.js & npm — ensure Node v16+ is installed.</li>
          <li>Create React project using CRA / Vite / Next.js.</li>
          <li>Build basic app pages: Home, Internship, Contact, About.</li>
          <li>Implement routing using react-router-dom.</li>
          <li>Create a GitHub public repository and push all code.</li>
          <li>Write README with setup, build, and deployment instructions.</li>
          <li>Install Firebase CLI using: npm install -g firebase-tools</li>
          <li>Login to Firebase: firebase login</li>
          <li>Initialize hosting: firebase init (Hosting → select project → build folder → SPA = yes)</li>
          <li>Build React app: npm run build</li>
          <li>Deploy manually first time: firebase deploy</li>
          <li>Create GitHub Actions workflow for CI/CD under .github/workflows</li>
          <li>Generate Firebase token: firebase login:ci</li>
          <li>Add FIREBASE_TOKEN to GitHub Secrets.</li>
          <li>Push to main — GitHub Actions auto deploys to Firebase.</li>
          <li>Verify Firebase Hosting URL.</li>
          <li>Submit GitHub repo + Hosted Link.</li>

        </ul>
      </div>

    </div>
  );
}

export default Internship;
