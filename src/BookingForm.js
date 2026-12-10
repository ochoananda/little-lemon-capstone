import { useState, useEffect, useRef } from "react";
import { getLocalDate, formatTime, formatDate } from "./bookingUtils";

function BookingForm(props) {
  // Reservation information
  const [step, setStep] = useState(1);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("17:00");
  const [guests, setGuests] = useState("1");
  const [occasion, setOccasion] = useState("Birthday");
  const [seating, setSeating] = useState("Indoor");

  // Customer information
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requests, setRequests] = useState("");

  const [touched, setTouched] = useState({});
  const headingRef = useRef(null);

  const today = getLocalDate();

  // Keep the selected time available.
  useEffect(() => {
    if (!props.availableTimes.includes(time)) {
      setTime(props.availableTimes[0] || "");
    }
  }, [props.availableTimes, time]);

  // Reservation validation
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

  const isSeatingValid = ["Indoor", "Outdoor"].includes(seating);

  const isReservationValid =
    isDateValid &&
    isTimeValid &&
    isGuestsValid &&
    isOccasionValid &&
    isSeatingValid;

  // Customer information validation
  const isNameValid = name.trim().length >= 2;

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const phoneDigits = phone.replace(/\D/g, "");

  const isPhoneValid =
    /^[+\d\s().-]+$/.test(phone) &&
    phoneDigits.length >= 7 &&
    phoneDigits.length <= 15;

  const isContactValid =
    isNameValid && isEmailValid && isPhoneValid && requests.length <= 500;

  function markTouched(field) {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));
  }

  function showError(field, valid, message) {
    if (touched[field] && !valid) {
      return (
        <span className="form-error" id={`${field}-error`}>
          {message}
        </span>
      );
    }

    return null;
  }

  // Move keyboard focus when changing steps.
  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  function handleSubmit(e) {
    e.preventDefault();

    if (step === 1) {
      if (isReservationValid) {
        setStep(2);
      }

      return;
    }

    if (!isReservationValid || !isContactValid) {
      return;
    }

    const reservation = {
      date,
      time,
      guests,
      occasion,
      seating,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      requests: requests.trim(),
    };

    props.submitForm(reservation);
  }

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-label="Table reservation"
    >
      {/* Booking progress */}
      <ol className="booking-steps" aria-label="Reservation progress">
        <li
          className={step === 1 ? "active" : "completed"}
          aria-current={step === 1 ? "step" : undefined}
        >
          <span>1</span>
          Reservation
        </li>

        <li
          className={step === 2 ? "active" : ""}
          aria-current={step === 2 ? "step" : undefined}
        >
          <span>2</span>
          Your details
        </li>
      </ol>

      {step === 1 ? (
        <>
          <h2 ref={headingRef} tabIndex={-1}>
            Reservation details
          </h2>

          {/* Reservation date */}
          <div className="form-group">
            <label htmlFor="res-date">Choose date</label>

            <input
              type="date"
              id="res-date"
              min={today}
              required
              value={date}
              aria-invalid={touched.date && !isDateValid}
              aria-describedby={
                touched.date && !isDateValid ? "date-error" : undefined
              }
              onBlur={() => markTouched("date")}
              onChange={(e) => {
                setDate(e.target.value);
                props.dispatch(e.target.value);
              }}
            />

            {showError(
              "date",
              isDateValid,
              "Please choose today or a future date.",
            )}
          </div>

          {/* Time and guest count */}
          <div className="booking-form-row">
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
                    {formatTime(availableTime)}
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
                aria-invalid={touched.guests && !isGuestsValid}
                aria-describedby={
                  touched.guests && !isGuestsValid ? "guests-error" : undefined
                }
                onBlur={() => markTouched("guests")}
                onChange={(e) => setGuests(e.target.value)}
              />

              {showError(
                "guests",
                isGuestsValid,
                "Please enter between 1 and 10 guests.",
              )}
            </div>
          </div>

          {/* Occasion */}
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

          {/* Seating preference */}
          <fieldset className="seating-fieldset">
            <legend>Seating preference</legend>

            <div className="seating-options">
              {["Indoor", "Outdoor"].map((option) => (
                <label
                  key={option}
                  className={`seating-option ${
                    seating === option ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="seating"
                    value={option}
                    checked={seating === option}
                    onChange={(e) => setSeating(e.target.value)}
                    required
                  />

                  <span className="seating-title">{option}</span>

                  <span className="seating-description">
                    {option === "Indoor"
                      ? "Relax in our dining room"
                      : "Enjoy our outdoor patio"}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            className="primary-button"
            disabled={!isReservationValid}
          >
            Continue
          </button>

          {!isReservationValid && (
            <p className="form-hint">
              Please complete all reservation details to continue.
            </p>
          )}
        </>
      ) : (
        <>
          <h2 ref={headingRef} tabIndex={-1}>
            Contact information
          </h2>

          <p className="booking-intro">
            Tell us a little about yourself so we can prepare for your visit.
          </p>

          {/* Full name */}
          <div className="form-group">
            <label htmlFor="customer-name">Full name</label>

            <input
              type="text"
              id="customer-name"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
              value={name}
              aria-invalid={touched.name && !isNameValid}
              aria-describedby={
                touched.name && !isNameValid ? "name-error" : undefined
              }
              onBlur={() => markTouched("name")}
              onChange={(e) => setName(e.target.value)}
            />

            {showError("name", isNameValid, "Please enter your full name.")}
          </div>

          {/* Email address */}
          <div className="form-group">
            <label htmlFor="customer-email">Email address</label>

            <input
              type="email"
              id="customer-email"
              autoComplete="email"
              required
              value={email}
              aria-invalid={touched.email && !isEmailValid}
              aria-describedby={
                touched.email && !isEmailValid ? "email-error" : undefined
              }
              onBlur={() => markTouched("email")}
              onChange={(e) => setEmail(e.target.value)}
            />

            {showError(
              "email",
              isEmailValid,
              "Please enter a valid email address.",
            )}
          </div>

          {/* Phone number */}
          <div className="form-group">
            <label htmlFor="customer-phone">Phone number</label>

            <input
              type="tel"
              id="customer-phone"
              autoComplete="tel"
              required
              value={phone}
              aria-invalid={touched.phone && !isPhoneValid}
              aria-describedby={
                touched.phone && !isPhoneValid ? "phone-error" : undefined
              }
              onBlur={() => markTouched("phone")}
              onChange={(e) => setPhone(e.target.value)}
            />

            {showError(
              "phone",
              isPhoneValid,
              "Please enter a valid phone number.",
            )}
          </div>

          {/* Special requests */}
          <div className="form-group">
            <label htmlFor="special-requests">
              Special requests (optional)
            </label>

            <textarea
              id="special-requests"
              rows={4}
              maxLength={500}
              value={requests}
              placeholder="Dietary needs, seating requests, or anything we should know."
              onChange={(e) => setRequests(e.target.value)}
            />

            <span className="character-count">{requests.length}/500</span>
          </div>

          {/* Reservation review */}
          <section
            className="reservation-summary"
            aria-labelledby="summary-heading"
          >
            <h3 id="summary-heading">Your reservation</h3>

            <dl>
              <div>
                <dt>Date</dt>
                <dd>{formatDate(date)}</dd>
              </div>

              <div>
                <dt>Time</dt>
                <dd>{formatTime(time)}</dd>
              </div>

              <div>
                <dt>Guests</dt>
                <dd>{guests}</dd>
              </div>

              <div>
                <dt>Occasion</dt>
                <dd>{occasion}</dd>
              </div>

              <div>
                <dt>Seating</dt>
                <dd>{seating}</dd>
              </div>
            </dl>
          </section>

          {/* API error feedback */}
          {props.submissionError && (
            <p className="submission-error" role="alert">
              {props.submissionError}
            </p>
          )}

          <button
            type="submit"
            className="primary-button"
            aria-label="Make your reservation"
            disabled={!isReservationValid || !isContactValid}
          >
            Make your reservation
          </button>

          {!isContactValid && (
            <p className="form-hint">
              Please complete your contact information.
            </p>
          )}

          <button
            type="button"
            className="secondary-button"
            onClick={() => setStep(1)}
          >
            Back to reservation details
          </button>
        </>
      )}
    </form>
  );
}

export default BookingForm;
