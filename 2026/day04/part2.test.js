const { solve } = require("./part2");

const testCases = [
  // TODO: Add test cases
  // Each case is [inputLines, expectedOutput], with one string per input line.
  // [["first line", "second line"], 42],
];

describe("Part 2", () => {
  testCases.forEach(([inputLines, expectedOutput], idx) => {
    test(`case ${idx + 1}`, () => {
      const result = solve(inputLines);
      expect(result).toBe(expectedOutput);
    });
  });
});
