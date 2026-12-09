function Main() {
  return (
    <main>
      <section id="hero">
        <div className="container hero-layout">
          <div className="hero-content">
            <h1>Little Lemon</h1>
            <h2>Chicago</h2>
            <p>
              We are a family-owned Mediterranean restaurant, focused on
              traditional recipies served with a modern twist.
            </p>
            <a href="/reservations">Reserve a table</a>
          </div>
          <img
            src="/assets/social-preview.jpg"
            alt="Bruschetta served on a plate"
            className="hero-image"
          />
        </div>
      </section>

      <section id="menu">
        <div className="container">
          <h2>This week's specials!</h2>
        </div>
      </section>

      <section id="testimonials">
        <div className="container">
          <h2>Testimonials</h2>
        </div>
      </section>

      <section id="about">
        <div className="container">
          <h2>About Little Lemon</h2>
        </div>
      </section>
    </main>
  );
}
export default Main;
