const { solve, processRawInput } = require("./part2");

const testCases = [
    [
        `....#..
.......
#......
.......
......#
.......
..#....`,
        1,
    ],
    //     [
    //         `#.#.#
    // .....
    // #.#.#
    // .....2
    // #.#.#`,
    //         5,
    //     ],
];

describe("Part 2", () => {
    testCases.forEach(([inputLines, expectedOutput], idx) => {
        test(`case ${idx + 1}`, () => {
            const input = processRawInput(inputLines);
            const result = solve(input);
            expect(result).toBe(expectedOutput);
        });
    });
});
