const { solve, solvePart, repeatSequenceForLength } = require("./part1");

const testCases = [
    ["rgbrgbrgbr", 3],
    ["?rv", 2],
    ["o??v???y", 5],
    ["??bg?v??", 4],
    ["??b?????", 1],
    ["???", 1],
];

describe("Part 1", () => {
    testCases.forEach(([input, expectedOutput], idx) => {
        const title = `case ${idx + 1} with input ${JSON.stringify(input)} expects ${expectedOutput}`;
        test(title, () => {
            const result = solvePart(input);
            expect(result).toBe(expectedOutput);
        });
    });

    test("repeatSequenceForLength works", () => {
        expect(repeatSequenceForLength("abc", 10)).toBe("abcabcabca");
    });
});
