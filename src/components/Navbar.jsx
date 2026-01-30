import "./Navbar.css";

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <header className="navbar">
      <div className="nav-container">

        {/* 🔹 Left: Photo + Name */}
       <div className="nav-left">
  <img
    src="/profile.jpg"
    alt="Nivetha K"
    className="nav-avatar"
  />
  <h2 className="logo">
    Nivetha K<span>.</span>
  </h2>
</div>


        {/* 🔹 Right: Links + Theme Toggle */}
        <nav className="nav-links">
          <a href="#home" className="nav-btn">Home</a>
          <a href="#about" className="nav-btn">About</a>
          <a href="#skills" className="nav-btn">Skills</a>
          <a href="#projects" className="nav-btn">Projects</a>
          <a href="#contact" className="nav-btn">Contact</a>

          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </nav>

      </div>
    </header>
  );
};

export default Navbar;
