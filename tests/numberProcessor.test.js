const { sumNumbers, findHighestAndLowest, averageNumbers } = require("../src/numberProcessor");

describe("Number Processor", () => {
  const file = "data/sample-numbers.txt";

  test("calculates sum correctly", () => {
    expect(sumNumbers(file)).toBeGreaterThan(0);
  });

  test("finds highest and lowest", () => {
    const result = findHighestAndLowest(file);
    expect(result.highest).toBeGreaterThan(result.lowest);
  });

  test("calculates average", () => {
    const avg = averageNumbers(file);
    expect(typeof avg).toBe("number");
    expect(avg).toBeGreaterThan(0);
  });
});
