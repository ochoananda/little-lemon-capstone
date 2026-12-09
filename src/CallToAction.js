import { Link } from "react-router-dom";

function CallToAction() {
  return (
    <section id="hero">
      <div className="container hero-layout">
        <div className="hero-content">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family-owned Mediterranean restaurant, focused on
            traditional recipies served with a modern twist.
          </p>
          <Link to="/reservations">Reserve a table</Link>
        </div>
        <img
          src="/assets/social-preview.jpg"
          alt="Bruschetta served on a plate"
          className="hero-image"
        />
      </div>
    </section>
  );
}

export default CallToAction;
