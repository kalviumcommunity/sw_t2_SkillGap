import { Link, NavLink } from "react-router-dom";


function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">SkillGap</Link>


      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/analyze">Analyze Skills</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}


export default Navbar;