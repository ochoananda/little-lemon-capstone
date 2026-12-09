function Chicago() {
  return (
    <section id="about">
      <div className="container about-layout">
        <div className="about-content">
          <h2>Little Lemon</h2>
          <h3>Chicago</h3>
          <p>
            Little Lemon is a family-owned Mediterranean restaurant located in
            Chicago. Inspired by traditional recipes and the rich flavors of the
            Mediterranean, we bring a modern twist to every dish.
          </p>
          <p>
            Our passion for fresh ingredients, authentic flavors, and warm
            hospitality creates a welcoming dining experience for friends and
            families to enjoy together.
          </p>
        </div>

        <div className="about-images">
          <img
            src="/assets/owners-1.jpg"
            className="about-image-one"
            alt="Little Lemon Restaurant Owners"
          />
          <img
            src="/assets/owners-2.jpg"
            className="about-image-two"
            alt="Little Lemon Restaurant Owners"
          />
        </div>
      </div>
    </section>
  );
}

export default Chicago;
