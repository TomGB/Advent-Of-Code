const { debug } = require("../../lib/debug");

const processRawInput = (input) => {
    const lines = input.trim().split("\n");
    return lines.map((line) => line.split(""));
};

const solve = (grid) => {
    debug(grid.map((x) => x.join("")));

    let count = 0;

    for (let characterY = 0; characterY < grid.length - 1; characterY++) {
        const line = grid[characterY];

        for (let characterX = 0; characterX < line.length - 1; characterX++) {
            const character = line[characterX];

            if (character == "#") {
                for (let p2Y = characterY; p2Y < grid.length; p2Y++) {
                    const startingPoint =
                        p2Y == characterY ? characterX + 1 : 0;
                    for (let p2X = startingPoint; p2X < line.length; p2X++) {
                        const nextCharacter = grid[p2Y][p2X];

                        const p1 = {
                            X: characterX,
                            Y: characterY,
                        };
                        const p2 = {
                            X: p2X,
                            Y: p2Y,
                        };

                        if (nextCharacter == "#") {
                            debug("FOUND");
                            const boxSizeX = p2X - characterX;
                            const boxSizeY = p2Y - characterY;

                            const p1 = {
                                X: characterX,
                                Y: characterY,
                            };
                            const p2 = {
                                X: p2X,
                                Y: p2Y,
                            };
                            const p3 = {
                                X: characterX + boxSizeY,
                                Y: characterY - boxSizeX,
                            };
                            const p4 = {
                                X: p2X + boxSizeY,
                                Y: p2Y - boxSizeX,
                            };

                            if (
                                p3.X < grid.length &&
                                p3.X >= 0 &&
                                p3.Y < grid.length &&
                                p3.Y >= 0 &&
                                p4.X < grid.length &&
                                p4.X >= 0 &&
                                p4.Y < grid.length &&
                                p4.Y >= 0 &&
                                boxSizeX <= 0
                            ) {
                                if (
                                    grid[p3.Y][p3.X] == "#" &&
                                    grid[p4.Y][p4.X] == "#"
                                ) {
                                    debug(
                                        grid.map((x) => x.join("")).join("\n"),
                                    );

                                    debug("boxSizeX", boxSizeX);
                                    debug("boxSizeY", boxSizeY);

                                    debug({
                                        p1,
                                        p2,
                                        p3,
                                        p4,
                                    });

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
