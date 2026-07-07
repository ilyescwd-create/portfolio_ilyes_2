import { navItems } from "../constants";
import Logo from "../assets/Logo.png";

const Navbar = () => {
  return (
    <nav className="navbar">
      <img src={Logo} alt="Logo" className="logo" />

      <ul className="items">
        {navItems.map((item) => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  ); 
};

export default Navbar;





