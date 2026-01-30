const Projects = () => {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="card">
        <h4>Digital Dining Administration System</h4>
        <p><strong>Tech:</strong> React, Node, Express, MongoDB</p>
        <p>
         Developed a web-based Digital Dining Administration System that
enables students to securely log in, vote on menu options, and submit
real-time feedback. The system supports mess authorities in analyzing
student preferences, improving transparency, and making data-driven
decisions to reduce food waste and enhance overall dining efficiency.
        </p>
      </div>

      <div className="card">
        <h4>NewsSphere</h4>
        <p><strong>Tech:</strong> React, Material UI, News API</p>
        <p>
          A modern news application that fetches real-time headlines from a public API. 
          Users can browse news by category, search for topics, and read full articles. 
          The UI is responsive and built with Material UI for a clean user experience.
        </p>
      </div>
    </section>
  );
};

export default Projects;
