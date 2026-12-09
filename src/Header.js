import Nav from "./Nav";
import { Link } from "react-router-dom";
function Header() {
  return (
    <header>
      <Link to="/" aria-label="Little Lemon homepage">
        <img src="/assets/logo.jpg" alt="Little Lemon restaurant" />
      </Link>
      <Nav />
    </header>
  );
}
export default Header;
