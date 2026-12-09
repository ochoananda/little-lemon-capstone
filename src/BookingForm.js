import { useState, useEffect } from "react";

function BookingForm(props) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("17:00");
  const [guests, setGuests] = useState("1");
  const [occasion, setOccasion] = useState("Birthday");

  useEffect(() => {
    if (!props.availableTimes.includes(time)) {
      setTime(props.availableTimes[0] || "");
    }
  }, [props.availableTimes, time]);

  function handleSubmit(e) {
    e.preventDefault();

    const reservation = {
      date: date,
      time: time,
      guests: guests,
      occasion: occasion,
    };

    props.submitForm(reservation);
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            props.dispatch(e.target.value);
          }}
        />
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        >
          {props.availableTimes.map((availableTime) => (
            <option key={availableTime} value={availableTime}>
              {availableTime}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="guests">Number of Guests</label>
        <input
          type="number"
          id="guests"
          min={1}
          max={10}
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>
        <select
          id="occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
        </select>
      </div>

      <div className="form-group">
        <button type="submit" className="primary-button">
          Make your reservation
        </button>
      </div>
    </form>
  );
}

export default BookingForm;
