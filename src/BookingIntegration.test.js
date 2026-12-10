import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Main from "./Main";
import { getLocalDate } from "./bookingUtils";

beforeEach(() => {
  global.fetchAPI.mockReturnValue(["17:00", "18:00", "19:00"]);

  global.submitAPI.mockReturnValue(true);
});

function renderApp(path = "/reservations") {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Main />
    </MemoryRouter>,
  );
}

function completeBooking() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  fireEvent.change(screen.getByLabelText("Choose date"), {
    target: { value: getLocalDate(tomorrow) },
  });

  fireEvent.change(screen.getByLabelText("Choose time"), {
    target: { value: "18:00" },
  });

  fireEvent.change(screen.getByLabelText("Number of Guests"), {
    target: { value: "4" },
  });

  fireEvent.click(screen.getByRole("radio", { name: /Outdoor/i }));

  fireEvent.click(screen.getByRole("button", { name: "Continue" }));

  fireEvent.change(screen.getByLabelText("Full name"), {
    target: { value: "Jane Smith" },
  });

  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "jane@example.com" },
  });

  fireEvent.change(screen.getByLabelText("Phone number"), {
    target: { value: "3125550100" },
  });

  fireEvent.click(
    screen.getByRole("button", {
      name: "Make your reservation",
    }),
  );
}

test("successful API submission opens personalized confirmation", () => {
  renderApp();
  completeBooking();

  expect(global.submitAPI).toHaveBeenCalled();

  expect(
    screen.getByRole("heading", {
      name: "Booking Confirmed!",
    }),
  ).toBeInTheDocument();

  expect(screen.getByText("Jane Smith")).toBeInTheDocument();
  expect(screen.getByText("6:00 PM")).toBeInTheDocument();
  expect(screen.getByText("Outdoor")).toBeInTheDocument();
});

test("unsuccessful API submission displays an error", () => {
  global.submitAPI.mockReturnValue(false);

  renderApp();
  completeBooking();

  expect(screen.getByRole("alert")).toHaveTextContent(
    "We couldn't complete your reservation. Please try again.",
  );

  expect(
    screen.getByRole("button", {
      name: "Make your reservation",
    }),
  ).toBeEnabled();
});

test("unexpected API errors are handled gracefully", () => {
  global.submitAPI.mockImplementation(() => {
    throw new Error("API unavailable");
  });

  renderApp();
  completeBooking();

  expect(screen.getByRole("alert")).toHaveTextContent(
    "Something went wrong. Please try again.",
  );
});

test("customers can retry an unsuccessful reservation", () => {
  global.submitAPI.mockReturnValueOnce(false).mockReturnValueOnce(true);

  renderApp();
  completeBooking();

  expect(screen.getByRole("alert")).toBeInTheDocument();

  fireEvent.click(
    screen.getByRole("button", {
      name: "Make your reservation",
    }),
  );

  expect(
    screen.getByRole("heading", {
      name: "Booking Confirmed!",
    }),
  ).toBeInTheDocument();
});

test("confirmation cannot be accessed without a reservation", () => {
  renderApp("/confirmed");

  expect(
    screen.getByRole("heading", {
      name: "No reservation found",
    }),
  ).toBeInTheDocument();

  expect(
    screen.queryByRole("heading", {
      name: "Booking Confirmed!",
    }),
  ).not.toBeInTheDocument();
});
