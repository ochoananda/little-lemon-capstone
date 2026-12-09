import { initializeTimes, updateTimes } from "./Main";

beforeEach(() => {
  jest.clearAllMocks();

  global.fetchAPI.mockReturnValue(["17:00", "18:00", "19:00"]);
});

test("initializeTimes returns available times from the API", () => {
  const result = initializeTimes();

  expect(result).toEqual(["17:00", "18:00", "19:00"]);

  expect(global.fetchAPI).toHaveBeenCalledWith(expect.any(Date));
});

test("updateTimes retrieves available times for the selected date", () => {
  const selectedDate = "2026-12-15";

  const result = updateTimes([], selectedDate);

  expect(result).toEqual(["17:00", "18:00", "19:00"]);

  expect(global.fetchAPI).toHaveBeenCalledWith(new Date("2026-12-15T00:00:00"));
});
