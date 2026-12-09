/* global fetchAPI */
import Homepage from "./Homepage";
import { Routes, Route } from "react-router-dom";
import BookingPage from "./BookingPage";
import { useReducer } from "react";
export function initializeTimes() {
  return fetchAPI(new Date());
}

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
  return (
    <main>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route
          path="/reservations"
          element={
            <BookingPage availableTimes={availableTimes} dispatch={dispatch} />
          }
        />
      </Routes>
    </main>
  );
}
export default Main;
