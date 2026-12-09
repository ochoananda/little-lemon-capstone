import Homepage from "./Homepage";
import { Routes, Route } from "react-router-dom";
import BookingPage from "./BookingPage";
function Main() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/reservations" element={<BookingPage />} />
      </Routes>
    </main>
  );
}
export default Main;
