import BookingForm from "./BookingForm";

function BookingPage(props) {
  return (
    <section id="booking">
      <div className="booking-banner">
        <div className="container">
          <h1>Reserve a Table</h1>
          <p>Your table at Little Lemon awaits.</p>
        </div>
      </div>

      <div className="container booking-content">
        <div className="booking-card">
          <BookingForm
            availableTimes={props.availableTimes}
            dispatch={props.dispatch}
            submitForm={props.submitForm}
            submissionError={props.submissionError}
          />
        </div>
      </div>
    </section>
  );
}

export default BookingPage;
