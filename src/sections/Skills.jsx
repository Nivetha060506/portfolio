import React from "react";
import "./Skills.css";

const Skills = () => {
  const skills = {
    "Programming Languages": ["C", "C++", "Python", "Java", "SQL"],
    "Web Technologies": ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js"],
    "Databases": ["MySQL", "MongoDB"],
    "CS Concepts": ["Basics of Data Structures", "OOPs", "DBMS"]
  };

  return (
    <section className="skills-section" id="skills">
      <h2>Technical Skills</h2>

      <div className="skills-container">
        {Object.entries(skills).map(([category, skillList], idx) => (
          <div className="skill-category" key={idx}>
            <h3>{category}</h3>

            <div className="skill-buttons">
              {skillList.map((skill, index) => (
                <button className="skill-btn" key={index}>
                  {skill}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
