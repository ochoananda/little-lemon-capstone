/* global fetchAPI, submitAPI */

import Homepage from "./Homepage";
import BookingPage from "./BookingPage";
import ConfirmedBooking from "./ConfirmedBooking";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useReducer, useState } from "react";

// Initialize available reservation times.
export function initializeTimes() {
  return fetchAPI(new Date());
}

// Update availability for the selected date.
export function updateTimes(state, action) {
  if (!action) {
    return initializeTimes();
  }

  return fetchAPI(new Date(`${action}T00:00:00`));
}

function Main() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    [],
    initializeTimes,
  );

  const [reservation, setReservation] = useState(null);
  const [submissionError, setSubmissionError] = useState("");

  const navigate = useNavigate();

  // Submit the reservation and handle API errors.
  function submitForm(formData) {
    setSubmissionError("");

    try {
      const success = submitAPI(formData);

      if (success) {
        setReservation(formData);
        navigate("/confirmed");
        return true;
      }

      setSubmissionError(
        "We couldn't complete your reservation. Please try again.",
      );

      return false;
    } catch (error) {
      setSubmissionError("Something went wrong. Please try again.");

      return false;
    }
  }

  return (
    <main id="main-content" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Homepage />} />

        <Route
          path="/reservations"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
              submissionError={submissionError}
            />
          }
        />

        <Route
          path="/confirmed"
          element={<ConfirmedBooking reservation={reservation} />}
        />
      </Routes>
    </main>
  );
}

export default Main;
