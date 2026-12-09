function TestimonialCard(props) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-rating">{"★".repeat(props.rating)}</div>

      <div className="testimonial-person">
        <div className="testimonial-avatar">{props.initial}</div>

        <h3>{props.name}</h3>
      </div>
      <p>{props.review}</p>
    </article>
  );
}

export default TestimonialCard;
