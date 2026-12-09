/* global fetchAPI, submitAPI */

import Homepage from "./Homepage";
import BookingPage from "./BookingPage";
import ConfirmedBooking from "./ConfirmedBooking";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useReducer } from "react";

// Initialize available reservation times
export function initializeTimes() {
  return fetchAPI(new Date());
}

// Update available times based on selected date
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

  const navigate = useNavigate();

  // Submit reservation to the API
  function submitForm(formData) {
    if (submitAPI(formData)) {
      navigate("/confirmed");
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
            />
          }
        />

        <Route path="/confirmed" element={<ConfirmedBooking />} />
      </Routes>
    </main>
  );
}

export default Main;
