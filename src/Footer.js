import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer>
      <img src="/assets/logo.jpg" alt="Little Lemon Restaurant" />

      <nav aria-label="Footer navigation">
        <h2>Navigation</h2>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <a href="/#about">About</a>
          </li>
          <li>
            <a href="/#menu">Menu</a>
          </li>
          <li>
            <Link to="/reservations">Reservations</Link>
          </li>
          <li>
            <Link to="/order">Order Online</Link>
          </li>
          <li>
            <Link to="/login">Login</Link>
          </li>
        </ul>
      </nav>

      <section>
        <h2>Contact</h2>
        <address>
          <p>Chicago, Illinois</p>
          <p>Phone Number</p>
          <p>Email Address</p>
        </address>
      </section>

      <section>
        <h2>Social Media</h2>
        <ul>
          <li>Instagram</li>
          <li>Facebook</li>
          <li>Twitter</li>
        </ul>
      </section>
      <p>© Little Lemon. All rights reserved.</p>
    </footer>
  );
}
export default Footer;
