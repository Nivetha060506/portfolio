import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import { motion } from "framer-motion";
import "./Home.css";

const Home = () => {
  const headingWords = ["Hi,", "I'm", "Nivetha", "👋"];

  return (
    <section id="home" className="home">
      <div className="home-content">
        {/* Text Section */}
        <div className="home-text">

          {/* EACH WORD animated LEFT ➜ RIGHT */}
          <h1>
            {headingWords.map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.3,
                  ease: "easeOut",
                }}
                style={{ display: "inline-block", marginRight: "8px" }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <h3>Computer Science & Engineering Student</h3>

          {/* 🔥 ROLE BUTTONS */}

          {/* Resume + Socials */}
          {/* Resume + Socials */}
<div className="home-actions">
  <a href="/resume.pdf" download className="btn">
    Download Resume
  </a>

  {/* 🔽 Socials go BELOW the button */}
  <div className="socials socials-below">
    <a href="https://github.com/Nivetha060506" target="_blank" rel="noreferrer">
      <FaGithub />
    </a>
    <a href="https://www.linkedin.com/in/nivetha-karuppanan-647244292/" target="_blank" rel="noreferrer">
      <FaLinkedin />
    </a>
    <a href="mailto:nivethakaruppanan553@gmail.com">
      <FaEnvelope />
    </a>
    <a href="tel:9342366068">
      <FaPhone />
    </a>
  </div>
</div>

        </div>
      </div>
    </section>
  );
};

export default Home;
