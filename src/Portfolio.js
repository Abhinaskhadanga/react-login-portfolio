import React from "react";
import { motion } from "framer-motion";
import "./Portfolio.css";

function Portfolio() {
  return (
    <div className="portfolio-container">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <img
          src="/profile.jpg" // ✅ Place your photo in public folder
          alt="Profile"
          className="profile-pic"
        />
        <h1>Abhinas Khadanga</h1>
        <p>Java Developer | React Beginner | MySQL | AI/ML Learner</p>

        {/* Social Links */}
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/abhinas2004" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:abhinas123@gmail.com">Email</a>
        </div>
      </motion.header>

      {/* About Me */}
      <motion.section
        className="about"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h2>About Me</h2>
        <p>
          Hi, I'm Abhinas. I am passionate about programming, web development,
          and learning new technologies. I have experience with Java, MySQL,
          and I'm currently working on full-stack projects.
        </p>
      </motion.section>

      {/* Skills */}
      <motion.section
        className="skills"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h2>Skills</h2>
        <ul>
          <li>Java</li>
          <li>MySQL</li>
          <li>React (Beginner)</li>
          <li>AI/ML Basics</li>
        </ul>
      </motion.section>

      {/* Projects */}
      <motion.section
        className="projects"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <h2>Projects</h2>
        <div className="project-cards">
          <motion.div className="card" whileHover={{ scale: 1.05 }}>
            <h3>Login System</h3>
            <p>React + MySQL authentication system.</p>
          </motion.div>
          <motion.div className="card" whileHover={{ scale: 1.05 }}>
            <h3>YOLOv4 Object Detection</h3>
            <p>Real-time object detection using C++ & OpenCV.</p>
          </motion.div>
          <motion.div className="card" whileHover={{ scale: 1.05 }}>
            <h3>ResQNet</h3>
            <p>Emergency response network for disasters.</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer>
        <p>Contact: abhinaskhadanga@gmail.com</p>
      </footer>
    </div>
  );
}

export default Portfolio;


