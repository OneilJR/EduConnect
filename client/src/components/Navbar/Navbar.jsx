import "./Navbar.css";
import {Link} from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <span>Edu</span>Connect
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Courses</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <div className="nav-btns">
       <Link to="/login">
<button className="login">
Login
</button>
</Link>
       <Link to="/register">
<button className="register">
Register
</button>
</Link>
      </div>

    </nav>
  );
}

export default Navbar;