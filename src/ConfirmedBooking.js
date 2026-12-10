import { Link } from "react-router-dom";
import { formatDate, formatTime } from "./bookingUtils";

function ConfirmedBooking({ reservation }) {
  // Prevent false confirmations when no booking exists.
  if (!reservation) {
    return (
      <section id="confirmation">
        <div className="container">
          <div className="confirmation-card">
            <h1>No reservation found</h1>

            <p>
              Please complete a reservation to view your booking confirmation.
            </p>

            <Link to="/reservations" className="primary-button">
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const firstName = reservation.name?.split(" ")[0];

  return (
    <section id="confirmation">
      <div className="container">
        <div className="confirmation-card">
          <div className="confirmation-icon" aria-hidden="true">
            ✓
          </div>

          <span className="confirmation-eyebrow">RESERVATION SUCCESSFUL</span>

          <h1>Booking Confirmed!</h1>

          <p>
            Thank you{firstName ? `, ${firstName}` : ""}! Your table at Little
            Lemon has been reserved.
          </p>

          <section
            className="reservation-summary confirmation-summary"
            aria-labelledby="confirmation-details"
          >
            <h2 id="confirmation-details">Your reservation</h2>

            <dl>
              <div>
                <dt>Date</dt>
                <dd>{formatDate(reservation.date)}</dd>
              </div>

              <div>
                <dt>Time</dt>
                <dd>{formatTime(reservation.time)}</dd>
              </div>

              <div>
                <dt>Guests</dt>
                <dd>{reservation.guests}</dd>
              </div>

              <div>
                <dt>Occasion</dt>
                <dd>{reservation.occasion}</dd>
              </div>

              <div>
                <dt>Seating</dt>
                <dd>{reservation.seating}</dd>
              </div>

              <div>
                <dt>Reserved for</dt>
                <dd>{reservation.name}</dd>
              </div>

              {reservation.requests && (
                <div>
                  <dt>Special requests</dt>
                  <dd>{reservation.requests}</dd>
                </div>
              )}
            </dl>
          </section>

          <div className="confirmation-location">
            <h3>Little Lemon Chicago</h3>
            <p>Mediterranean dining in Chicago, Illinois.</p>
            <p>We look forward to welcoming you!</p>
          </div>

          <div className="confirmation-actions">
            <Link to="/" className="primary-button">
              Back to Home
            </Link>

            <Link to="/reservations" className="secondary-button">
              Make Another Reservation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
