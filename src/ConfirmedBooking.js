import { Link } from "react-router-dom";

function ConfirmedBooking() {
  return (
    <section id="confirmation">
      <div className="container">
        <div className="confirmation-card">
          <div className="confirmation-icon" aria-hidden="true">
            ✓
          </div>
          <h1>Booking Confirmed!</h1>

          <p>
            Thank you for choosing Little Lemon. Your reservation has been
            confirmed.
          </p>

          <p>We look forward to welcoming you!</p>

          <Link to="/" className="primary-button">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
