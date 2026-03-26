import { useState } from "react";

const Navbar = ({ schoolName, setPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo" onClick={() => setPage("home")}>
          🎓 {schoolName}
        </div>
        <ul className={`nav-links ${isOpen ? "open" : ""}`}>
          <li
            onClick={() => {
              setPage("home");
              setIsOpen(false);
            }}
          >
            হোম
          </li>
          <li
            onClick={() => {
              setPage("about");
              setIsOpen(false);
            }}
          >
            আমাদের সম্পর্কে
          </li>
          <li
            onClick={() => {
              setPage("teachers");
              setIsOpen(false);
            }}
          >
            শিক্ষকবৃন্দ
          </li>
        </ul>
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✕" : "☰"}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
