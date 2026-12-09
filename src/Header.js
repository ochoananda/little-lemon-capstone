import logo from "./assets/logo.jpg";
import Nav from "./Nav";

function Header() {
  return (
    <header>
      <a href="/" aria-label="Little Lemon homepage">
        <img src={logo} alt="Little Lemon restaurant" />
      </a>
      <Nav />
    </header>
  );
}
export default Header;
