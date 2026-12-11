import { Link, NavLink } from "react-router";
import "./navbar.css";
import { useState } from "react";

function Navbar() {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <Link to="/">
          <img
            src="../../src/assets/PepeLogos/monkaW.svg"
            className="navbar__logo"
            alt="Home Logo"
          />
        </Link>
        <div className="navbar__anchor_div">
          <NavLink to="/edit" className="navbar__anchor">
            Edit
          </NavLink>
          <NavLink to="/upload" className="navbar__anchor">
            Upload
          </NavLink>
          <NavLink to="/index" className="navbar__anchor navbar__index_anchor">
            Index
          </NavLink>
        </div>
        <div
          className={`navbar__mobile_menu ${isOpen ? "navbar__mobile_menu--open" : ""}`}
        >
          <Link to="/edit" className="navbar__anchor">
            Edit
          </Link>
          <Link to="/upload" className="navbar__anchor">
            Upload
          </Link>
          <Link to="/index" className="navbar__anchor navbar__index_anchor">
            Index
          </Link>
        </div>
        <button
          className="navbar__mobile_menu_button"
          onClick={() => {
            setOpen((prev) => !prev);
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line
              x1="3"
              y1="6"
              x2="21"
              y2="6"
              className={`navbar__mobile_menu_line_1 ${isOpen ? "navbar__is_open" : ""}`}
            />
            <line
              x1="3"
              y1="12"
              x2="21"
              y2="12"
              className={`navbar__mobile_menu_line_2 ${isOpen ? "navbar__is_open" : ""}`}
            />
            <line
              x1="3"
              y1="18"
              x2="21"
              y2="18"
              className={`navbar__mobile_menu_line_3 ${isOpen ? "navbar__is_open" : ""}`}
            />
          </svg>
        </button>
      </nav>
    </>
  );
}
export default Navbar;
