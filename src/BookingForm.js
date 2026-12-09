import { useState, useEffect } from "react";

function BookingForm(props) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("17:00");
  const [guests, setGuests] = useState("1");
  const [occasion, setOccasion] = useState("Birthday");

  const [touched, setTouched] = useState({});

  // Get today's date in the user's local timezone
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0",
  )}-${String(now.getDate()).padStart(2, "0")}`;

  // Keep the selected time available
  useEffect(() => {
    if (!props.availableTimes.includes(time)) {
      setTime(props.availableTimes[0] || "");
    }
  }, [props.availableTimes, time]);

  // Validation rules
  const isDateValid = date !== "" && date >= today;

  const isTimeValid = time !== "" && props.availableTimes.includes(time);

  const isGuestsValid =
    guests !== "" &&
    Number.isInteger(Number(guests)) &&
    Number(guests) >= 1 &&
    Number(guests) <= 10;

  const isOccasionValid = ["Birthday", "Anniversary", "Engagement"].includes(
    occasion,
  );

  const isFormValid =
    isDateValid && isTimeValid && isGuestsValid && isOccasionValid;

  // Track which fields the customer has interacted with
  function markTouched(field) {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!isFormValid) {
      return;
    }

    const reservation = {
      date: date,
      time: time,
      guests: guests,
      occasion: occasion,
    };

    props.submitForm(reservation);
  }

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-label="Table reservation"
    >
      <div className="form-group">
        <label htmlFor="res-date">Choose date</label>

        <input
          type="date"
          id="res-date"
          min={today}
          required
          value={date}
          aria-invalid={touched.date && !isDateValid ? true : undefined}
          aria-describedby={
            touched.date && !isDateValid ? "date-error" : undefined
          }
          onBlur={() => markTouched("date")}
          onChange={(e) => {
            setDate(e.target.value);
            props.dispatch(e.target.value);
          }}
        />

        {touched.date && !isDateValid && (
          <span className="form-error" id="date-error">
            Please choose today or a future date.
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose time</label>

        <select
          id="res-time"
          required
          value={time}
          aria-invalid={!isTimeValid}
          aria-describedby={!isTimeValid ? "time-error" : undefined}
          onChange={(e) => setTime(e.target.value)}
        >
          {props.availableTimes.length === 0 && (
            <option value="">No available times</option>
          )}

          {props.availableTimes.map((availableTime) => (
            <option key={availableTime} value={availableTime}>
              {availableTime}
            </option>
          ))}
        </select>

        {!isTimeValid && (
          <span className="form-error" id="time-error">
            Please select an available reservation time.
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="guests">Number of Guests</label>

        <input
          type="number"
          id="guests"
          min={1}
          max={10}
          step={1}
          required
          value={guests}
          aria-invalid={touched.guests && !isGuestsValid ? true : undefined}
          aria-describedby={
            touched.guests && !isGuestsValid ? "guests-error" : undefined
          }
          onBlur={() => markTouched("guests")}
          onChange={(e) => setGuests(e.target.value)}
        />

        {touched.guests && !isGuestsValid && (
          <span className="form-error" id="guests-error">
            Please enter between 1 and 10 guests.
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="occasion">Occasion</label>

        <select
          id="occasion"
          required
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
        >
          <option value="Birthday">Birthday</option>
          <option value="Anniversary">Anniversary</option>
          <option value="Engagement">Engagement</option>
        </select>
      </div>

      <div className="form-group">
        <button
          type="submit"
          className="primary-button"
          disabled={!isFormValid}
          aria-label="Make your reservation"
        >
          Make your reservation
        </button>

        {!isFormValid && (
          <p className="form-hint">
            Please complete all reservation details to continue.
          </p>
        )}
      </div>
    </form>
  );
}

export default BookingForm;
