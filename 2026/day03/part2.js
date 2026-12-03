const { debug } = require("../../lib/debug");

const processRawInput = (input) => {
    const lines = input.trim().split("\n");
    return lines.map((line) => line.split(""));
};

const solve = (grid) => {
    debug(grid);

    let count = 0;

    for (let characterY = 0; characterY < grid.length - 1; characterY++) {
        const line = grid[characterY];

        for (let characterX = 0; characterX < line.length - 1; characterX++) {
            const character = line[characterX];

            if (character == "#") {
                for (
                    let nextLineIndex = characterY;
                    nextLineIndex < grid.length;
                    nextLineIndex++
                ) {
                    const startingPoint =
                        nextLineIndex == characterY ? characterX + 1 : 0;
                    for (
                        let nextCharacterIndex = startingPoint;
                        nextCharacterIndex < line.length;
                        nextCharacterIndex++
                    ) {
                        const nextCharacter =
                            grid[nextLineIndex][nextCharacterIndex];

                        if (nextCharacter == "#") {
                            const boxSizeX = nextCharacterIndex - characterX;
                            const boxSizeY = nextLineIndex - characterY;

                            debug("boxSizeX", boxSizeX);
                            debug("boxSizeY", boxSizeY);

                            if (
                                boxSizeX + characterY < grid.length &&
                                boxSizeX + characterY >= 0 &&
                                boxSizeY + characterX < grid.length &&
                                boxSizeY + characterX >= 0 &&
                                boxSizeY + characterY < grid.length &&
                                boxSizeY + characterY >= 0 &&
                                characterX + boxSizeX < grid.length &&
                                characterX + boxSizeX >= 0
                            ) {
                                const p1 = { X: characterX, Y: characterY };
                                const p2 = {
                                    X: nextLineIndex,
                                    Y: nextCharacterIndex,
                                };
                                const p3 = {
                                    X: characterX + boxSizeX,
                                    Y: characterY + boxSizeY,
                                };
                                const p4 = {
                                    X: characterX + boxSizeY,
                                    Y: characterY + boxSizeX,
                                };
                                debug({ p1, p2, p3, p4 });
                                if (
                                    grid[boxSizeX + characterY][
                                        boxSizeY + characterX
                                    ] == "#" &&
                                    grid[boxSizeY + characterY][
                                        characterX + boxSizeX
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
    }

    return count;
};

const run = (input) => {
    const processedInput = processRawInput(input);
    const result = solve(processedInput);
    return result;
};

module.exports = { solve, run, processRawInput };
