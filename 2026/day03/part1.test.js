const { solve, processRawInput } = require("./part1");

const testCases = [
    [
        `#.###
.##.#
##.##
.#.#.
.##.#`,
        1,
    ],
    [
        `#.#.#
.....
#.#.#
.....
#.#.#`,
        5,
    ],
];

describe("Part 1", () => {
    testCases.forEach(([inputLines, expectedOutput], idx) => {
        test(`case ${idx + 1}`, () => {
            const input = processRawInput(inputLines);
            const result = solve(input);
            expect(result).toBe(expectedOutput);
        });
    });
});
