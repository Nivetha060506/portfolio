import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-content">
        
        {/* Text */}
        <div className="about-text">
          <h2>About Me</h2>
          <p>
  I'm a Computer Science & Engineering student passionate about building
  modern, responsive web applications using React and full-stack tools.
</p>

<p>
  I enjoy turning ideas into real-world projects and continuously improving
  my skills in JavaScript, frontend development, and problem-solving.
</p>

<p>
  My goal is to grow as a software developer and create meaningful digital
  experiences that are simple, efficient, and user-focused.
</p>

        </div>

        {/* Image */}
        <div className="about-image">
          <motion.img
            src="/girl.png"
            alt="About illustration"
            initial={{ y: 0 }}
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

      </div>
    </section>
  );
};

export default About;
