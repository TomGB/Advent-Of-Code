const { debug } = require("../../lib/debug");

const processRawInput = (input) => {
    const lines = input.trim().split("\n");
    return lines.map((line) => line.split(""));
};

const solve = (input) => {
    let count = 0;

    for (let characterY = 0; characterY < input.length - 1; characterY++) {
        const line = input[characterY];

        for (let characterX = 0; characterX < line.length - 1; characterX++) {
            const character = line[characterX];

            if (character == "#") {
                for (
                    let nextCharacterIndex = characterX + 1;
                    nextCharacterIndex < line.length;
                    nextCharacterIndex++
                ) {
                    const nextCharacter = line[nextCharacterIndex];

                    if (nextCharacter == "#") {
                        const boxSize = nextCharacterIndex - characterX;

                        if (boxSize + characterY < input.length) {
                            if (
                                input[boxSize + characterY][characterX] ==
                                    "#" &&
                                input[boxSize + characterY][
                                    characterX + boxSize
                                ] == "#"
                            ) {
                                count++;
                            }
                        }
                    }
                }
            }
        }
    }

    return count;
};

const run = (input) => {
    const processedInput = processRawInput(input);
    const result = solve(processedInput);
    return result;
};

module.exports = { solve, run, processRawInput };
