import { initializeTimes, updateTimes } from "./Main";

test("initializeTimes returns the correct available times", () => {
  const expectedTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];

  expect(initializeTimes()).toEqual(expectedTimes);
});

test("updateTimes returns the existing state", () => {
  const currentState = ["17:00", "18:00", "19:00"];

  const selectedDate = "2026-12-15";

  expect(updateTimes(currentState, selectedDate)).toEqual(currentState);
});
