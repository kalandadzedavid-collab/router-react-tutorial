import { Link } from "react-router-dom";
const Nav = () => {
  return (
    <>
      <nav className="flex gap-5 bg-gray-300">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </>
  );
};

export default Nav;
