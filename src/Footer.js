import logo from "./assets/logo.jpg";

function Footer() {
  return (
    <footer>
      <img src={logo} alt="Little Lemon Restaurant" />

      <nav aria-label="Footer navigation">
        <h2>Navigation</h2>
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#menu">Menu</a>
          </li>
          <li>
            <a href="/reservations">Reservations</a>
          </li>
          <li>
            <a href="/order">Order Online</a>
          </li>
          <li>
            <a href="/login">Login</a>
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
