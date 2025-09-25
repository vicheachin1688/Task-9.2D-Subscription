import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">DEV@Deakin</Link>
        <Link to="/plans">Plans</Link>
        <Link to="/post">Post</Link>
      </div>
    </header>
  );
}
