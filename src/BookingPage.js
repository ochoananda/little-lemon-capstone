import BookingForm from "./BookingForm";

function BookingPage(props) {
  return (
    <section id="booking">
      <div className="booking-banner">
        <div className="container">
          <h1>Reserve a Table</h1>
          <p>Choose your dining preferences.</p>
        </div>
      </div>

      <div className="container booking-content">
        <div className="booking-card">
          <h2>Reservation details</h2>

          <BookingForm
            availableTimes={props.availableTimes}
            dispatch={props.dispatch}
            submitForm={props.submitForm}
          />
        </div>
      </div>
    </section>
  );
}

export default BookingPage;
