import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./BookingForm";

// Sample reservation times
const availableTimes = ["17:00", "18:00", "19:00"];

// Generate dates without hardcoding them
function getDate(daysFromToday = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromToday);

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0",
  )}-${String(date.getDate()).padStart(2, "0")}`;
}

// Reusable test setup
function renderBookingForm(times = availableTimes) {
  const dispatch = jest.fn();
  const submitForm = jest.fn();

  render(
    <BookingForm
      availableTimes={times}
      dispatch={dispatch}
      submitForm={submitForm}
    />,
  );

  return { dispatch, submitForm };
}

// Original rendering test
test("renders the Choose date label", () => {
  renderBookingForm();

  expect(screen.getByLabelText("Choose date")).toBeInTheDocument();
});

// HTML5 validation tests
test("date input has correct HTML5 validation", () => {
  renderBookingForm();

  const dateInput = screen.getByLabelText("Choose date");

  expect(dateInput).toHaveAttribute("type", "date");
  expect(dateInput).toBeRequired();
  expect(dateInput).toHaveAttribute("min", getDate());
});

test("time input is required", () => {
  renderBookingForm();

  expect(screen.getByLabelText("Choose time")).toBeRequired();
});

test("guest input has correct HTML5 validation", () => {
  renderBookingForm();

  const guestsInput = screen.getByLabelText("Number of Guests");

  expect(guestsInput).toHaveAttribute("type", "number");
  expect(guestsInput).toHaveAttribute("min", "1");
  expect(guestsInput).toHaveAttribute("max", "10");
  expect(guestsInput).toHaveAttribute("step", "1");
  expect(guestsInput).toBeRequired();
});

test("occasion input is required", () => {
  renderBookingForm();

  expect(screen.getByLabelText("Occasion")).toBeRequired();
});

// React validation tests
test("submit button is disabled when date is empty", () => {
  renderBookingForm();

  expect(
    screen.getByRole("button", {
      name: "Make your reservation",
    }),
  ).toBeDisabled();
});

test("past reservation dates are invalid", () => {
  renderBookingForm();

  const dateInput = screen.getByLabelText("Choose date");

  fireEvent.change(dateInput, {
    target: { value: getDate(-1) },
  });

  fireEvent.blur(dateInput);

  expect(
    screen.getByText("Please choose today or a future date."),
  ).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Make your reservation",
    }),
  ).toBeDisabled();
});

test.each(["0", "11", "2.5", ""])(
  "guest count of %s is invalid",
  (guestCount) => {
    renderBookingForm();

    fireEvent.change(screen.getByLabelText("Choose date"), {
      target: { value: getDate(1) },
    });

    const guestsInput = screen.getByLabelText("Number of Guests");

    fireEvent.change(guestsInput, {
      target: { value: guestCount },
    });

    fireEvent.blur(guestsInput);

    expect(
      screen.getByText("Please enter between 1 and 10 guests."),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: "Make your reservation",
      }),
    ).toBeDisabled();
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

  expect(
    screen.getByRole("button", {
      name: "Make your reservation",
    }),
  ).toBeEnabled();
});

test("submit button is disabled when no times are available", () => {
  renderBookingForm([]);

  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: getDate(1) },
  });

  expect(screen.getByText("No available times")).toBeInTheDocument();

  expect(
    screen.getByRole("button", {
      name: "Make your reservation",
    }),
  ).toBeDisabled();
});

// Date change test
test("changing the date dispatches the selected date", () => {
  const { dispatch } = renderBookingForm();

  const selectedDate = getDate(1);

  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: selectedDate },
  });

  expect(dispatch).toHaveBeenCalledWith(selectedDate);
});

// Submission tests
test("valid reservation submits the correct form data", () => {
  const { submitForm } = renderBookingForm();

  const selectedDate = getDate(1);

  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: selectedDate },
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

  const submitButton = screen.getByRole("button", {
    name: "Make your reservation",
  });

  expect(submitButton).toBeEnabled();

  fireEvent.click(submitButton);

  expect(submitForm).toHaveBeenCalledTimes(1);

  expect(submitForm).toHaveBeenCalledWith({
    date: selectedDate,
    time: "18:00",
    guests: "4",
    occasion: "Anniversary",
  });
});

test("invalid reservation cannot be submitted", () => {
  const { submitForm } = renderBookingForm();

  const submitButton = screen.getByRole("button", {
    name: "Make your reservation",
  });

  expect(submitButton).toBeDisabled();

  fireEvent.click(submitButton);

  expect(submitForm).not.toHaveBeenCalled();
});

test("submission handler rejects invalid form data", () => {
  const { submitForm } = renderBookingForm();

  const submitButton = screen.getByRole("button", {
    name: "Make your reservation",
  });

  fireEvent.submit(submitButton);

  expect(submitForm).not.toHaveBeenCalled();
});
