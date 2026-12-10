import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";
import { getLocalDate } from "./bookingUtils";

const availableTimes = ["17:00", "18:00", "19:00"];

// Generate dates relative to today.
function getDate(days = 0) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return getLocalDate(date);
}

// Reusable test setup.
function renderBookingForm(times = availableTimes, extraProps = {}) {
  const dispatch = jest.fn();
  const submitForm = jest.fn();

  render(
    <BookingForm
      availableTimes={times}
      dispatch={dispatch}
      submitForm={submitForm}
      {...extraProps}
    />,
  );

  return { dispatch, submitForm };
}

function continueButton() {
  return screen.getByRole("button", {
    name: "Continue",
  });
}

function reservationButton() {
  return screen.getByRole("button", {
    name: "Make your reservation",
  });
}

// Complete the first booking step.
function completeReservationDetails() {
  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: getDate(1) },
  });

  fireEvent.change(screen.getByLabelText("Choose time"), {
    target: { value: "18:00" },
  });

  fireEvent.change(screen.getByLabelText("Number of Guests"), {
    target: { value: "4" },
  });

  fireEvent.change(screen.getByLabelText("Occasion"), {
    target: { value: "Anniversary" },
  });

  fireEvent.click(screen.getByRole("radio", { name: /Outdoor/i }));

  fireEvent.click(continueButton());
}

// Complete the second booking step.
function completeContactDetails() {
  fireEvent.change(screen.getByLabelText("Full name"), {
    target: { value: "Jane Smith" },
  });

  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "jane@example.com" },
  });

  fireEvent.change(screen.getByLabelText("Phone number"), {
    target: { value: "3125550100" },
  });
}

// Rendering tests

test("renders the reservation form", () => {
  renderBookingForm();

  expect(screen.getByLabelText("Choose date")).toBeInTheDocument();
});

test("displays indoor and outdoor seating options", () => {
  renderBookingForm();

  expect(screen.getByRole("radio", { name: /Indoor/i })).toBeInTheDocument();

  expect(screen.getByRole("radio", { name: /Outdoor/i })).toBeInTheDocument();
});

test("displays reservation times in AM/PM format", () => {
  renderBookingForm();

  expect(screen.getByRole("option", { name: "6:00 PM" })).toHaveValue("18:00");
});

// HTML5 validation tests

test("date input has correct HTML5 validation", () => {
  renderBookingForm();

  const input = screen.getByLabelText("Choose date");

  expect(input).toHaveAttribute("type", "date");
  expect(input).toBeRequired();
  expect(input).toHaveAttribute("min", getDate());
});

test("time input is required", () => {
  renderBookingForm();

  expect(screen.getByLabelText("Choose time")).toBeRequired();
});

test("guest input has correct HTML5 validation", () => {
  renderBookingForm();

  const input = screen.getByLabelText("Number of Guests");

  expect(input).toHaveAttribute("type", "number");
  expect(input).toHaveAttribute("min", "1");
  expect(input).toHaveAttribute("max", "10");
  expect(input).toHaveAttribute("step", "1");
  expect(input).toBeRequired();
});

test("occasion input is required", () => {
  renderBookingForm();

  expect(screen.getByLabelText("Occasion")).toBeRequired();
});

test("seating preference is required", () => {
  renderBookingForm();

  expect(screen.getByRole("radio", { name: /Indoor/i })).toBeRequired();
});

test("contact information has correct HTML5 validation", () => {
  renderBookingForm();
  completeReservationDetails();

  expect(screen.getByLabelText("Full name")).toBeRequired();

  expect(screen.getByLabelText("Full name")).toHaveAttribute("minlength", "2");

  expect(screen.getByLabelText("Email address")).toHaveAttribute(
    "type",
    "email",
  );

  expect(screen.getByLabelText("Email address")).toBeRequired();

  expect(screen.getByLabelText("Phone number")).toHaveAttribute("type", "tel");

  expect(screen.getByLabelText("Phone number")).toBeRequired();
});

test("special requests are optional and limited to 500 characters", () => {
  renderBookingForm();
  completeReservationDetails();

  const input = screen.getByLabelText("Special requests (optional)");

  expect(input).not.toBeRequired();
  expect(input).toHaveAttribute("maxlength", "500");
});

// Reservation validation tests

test("Continue is disabled when date is empty", () => {
  renderBookingForm();

  expect(continueButton()).toBeDisabled();
});

test("past dates are invalid", () => {
  renderBookingForm();

  const input = screen.getByLabelText("Choose date");

  fireEvent.change(input, {
    target: { value: getDate(-1) },
  });

  fireEvent.blur(input);

  expect(
    screen.getByText("Please choose today or a future date."),
  ).toBeInTheDocument();

  expect(continueButton()).toBeDisabled();
});

test.each(["0", "11", "2.5", ""])(
  "guest count of %s is invalid",
  (guestCount) => {
    renderBookingForm();

    fireEvent.change(screen.getByLabelText("Choose date"), {
      target: { value: getDate(1) },
    });

    const input = screen.getByLabelText("Number of Guests");

    fireEvent.change(input, {
      target: { value: guestCount },
    });

    fireEvent.blur(input);

    expect(
      screen.getByText("Please enter between 1 and 10 guests."),
    ).toBeInTheDocument();

    expect(continueButton()).toBeDisabled();
  },
);

test.each(["1", "5", "10"])("guest count of %s is valid", (guestCount) => {
  renderBookingForm();

  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: getDate(1) },
  });

  fireEvent.change(screen.getByLabelText("Number of Guests"), {
    target: { value: guestCount },
  });

  expect(continueButton()).toBeEnabled();
});

test("Continue is disabled when no times are available", () => {
  renderBookingForm([]);

  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: getDate(1) },
  });

  expect(screen.getByText("No available times")).toBeInTheDocument();

  expect(continueButton()).toBeDisabled();
});

test("changing the date dispatches the selected date", () => {
  const { dispatch } = renderBookingForm();

  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: getDate(1) },
  });

  expect(dispatch).toHaveBeenCalledWith(getDate(1));
});

// Two-step navigation tests

test("valid reservation details open the contact step", () => {
  const { submitForm } = renderBookingForm();

  completeReservationDetails();

  expect(
    screen.getByRole("heading", {
      name: "Contact information",
    }),
  ).toBeInTheDocument();

  expect(submitForm).not.toHaveBeenCalled();
});

test("going back preserves reservation details", () => {
  renderBookingForm();
  completeReservationDetails();

  fireEvent.click(
    screen.getByRole("button", {
      name: "Back to reservation details",
    }),
  );

  expect(screen.getByLabelText("Choose date")).toHaveValue(getDate(1));

  expect(screen.getByLabelText("Choose time")).toHaveValue("18:00");

  expect(screen.getByLabelText("Number of Guests")).toHaveValue(4);

  expect(screen.getByRole("radio", { name: /Outdoor/i })).toBeChecked();
});

test("going back preserves customer information", () => {
  renderBookingForm();
  completeReservationDetails();
  completeContactDetails();

  fireEvent.click(
    screen.getByRole("button", {
      name: "Back to reservation details",
    }),
  );

  fireEvent.click(continueButton());

  expect(screen.getByLabelText("Full name")).toHaveValue("Jane Smith");

  expect(screen.getByLabelText("Email address")).toHaveValue(
    "jane@example.com",
  );
});

test("reservation summary displays selected details", () => {
  renderBookingForm();
  completeReservationDetails();

  expect(screen.getByText("6:00 PM")).toBeInTheDocument();
  expect(screen.getByText("Outdoor")).toBeInTheDocument();
  expect(screen.getByText("Anniversary")).toBeInTheDocument();
});

// Contact information validation tests

test("submission is disabled when contact fields are empty", () => {
  renderBookingForm();
  completeReservationDetails();

  expect(reservationButton()).toBeDisabled();
});

test("invalid customer name prevents submission", () => {
  renderBookingForm();
  completeReservationDetails();
  completeContactDetails();

  const input = screen.getByLabelText("Full name");

  fireEvent.change(input, {
    target: { value: " " },
  });

  fireEvent.blur(input);

  expect(screen.getByText("Please enter your full name.")).toBeInTheDocument();

  expect(reservationButton()).toBeDisabled();
});

test("invalid email prevents submission", () => {
  renderBookingForm();
  completeReservationDetails();
  completeContactDetails();

  const input = screen.getByLabelText("Email address");

  fireEvent.change(input, {
    target: { value: "invalid-email" },
  });

  fireEvent.blur(input);

  expect(
    screen.getByText("Please enter a valid email address."),
  ).toBeInTheDocument();

  expect(reservationButton()).toBeDisabled();
});

test("invalid phone number prevents submission", () => {
  renderBookingForm();
  completeReservationDetails();
  completeContactDetails();

  const input = screen.getByLabelText("Phone number");

  fireEvent.change(input, {
    target: { value: "123" },
  });

  fireEvent.blur(input);

  expect(
    screen.getByText("Please enter a valid phone number."),
  ).toBeInTheDocument();

  expect(reservationButton()).toBeDisabled();
});

test("valid contact information enables submission", () => {
  renderBookingForm();
  completeReservationDetails();
  completeContactDetails();

  expect(reservationButton()).toBeEnabled();
});

// Submission tests

test("valid reservation submits complete booking data", () => {
  const { submitForm } = renderBookingForm();

  completeReservationDetails();
  completeContactDetails();

  fireEvent.change(screen.getByLabelText("Special requests (optional)"), {
    target: { value: "Window table, please." },
  });

  fireEvent.click(reservationButton());

  expect(submitForm).toHaveBeenCalledTimes(1);

  expect(submitForm).toHaveBeenCalledWith({
    date: getDate(1),
    time: "18:00",
    guests: "4",
    occasion: "Anniversary",
    seating: "Outdoor",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "3125550100",
    requests: "Window table, please.",
  });
});

test("invalid reservation cannot be submitted", () => {
  const { submitForm } = renderBookingForm();

  completeReservationDetails();

  fireEvent.click(reservationButton());

  expect(submitForm).not.toHaveBeenCalled();
});

test("submission handler rejects invalid contact information", () => {
  const { submitForm } = renderBookingForm();

  completeReservationDetails();

  fireEvent.submit(
    screen.getByRole("form", {
      name: "Table reservation",
    }),
  );

  expect(submitForm).not.toHaveBeenCalled();
});

test("API failure displays an accessible error message", () => {
  renderBookingForm(availableTimes, {
    submissionError: "We couldn't complete your reservation. Please try again.",
  });

  completeReservationDetails();
  completeContactDetails();

  expect(screen.getByRole("alert")).toHaveTextContent(
    "We couldn't complete your reservation. Please try again.",
  );

  expect(reservationButton()).toBeEnabled();
});
