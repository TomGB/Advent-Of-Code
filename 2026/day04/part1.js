const { debug } = require("../../lib/debug");

const processRawInput = (input) => {
    const lines = input.trim().split("\n");
    return lines;
};

const solve = (input) => {
    debug("Input:", input);
    return 0;
};

const solvePart = (input) => {
    debug("part:", input);

    const match = input.match(/[^?](.*[^?])?/);

    if (!match) return 1;

    const line = match[0];

    if (line.length == 1) return 1;
    if (line.length == 2) {
        if (line[0] == line[1]) {
            return 1;
        } else {
            return 2;
        }
    }

    const letters = line.match(/[a-z]/g);

    const letterOptions = [...new Set(letters)];

    let sequence = letterOptions[0];

    let letterCount = 1;

    debug("before do");

    do {
        if (line[letterCount] != "?") {
            sequence += line[letterCount];
            letterCount++;
        } else {
            letterCount = line.length;
        }
    } while (sequence.length < letterOptions.length && index < line.length);

    if (matchSequence(line, sequence)) {
        return sequence.length;
    }

    return appendAndMatch(line, [sequence], letterOptions);
};

const appendAndMatch = (line, sequences, letterOptions) => {
    const newSequences = letterOptions.map((letterOption) => {
        return sequence + nextLetter;
    });

    const result = newSequences
        .map((sequence) => {
            if (matchSequence(line, sequence)) {
                return sequence.length;
            }
        })
        .filter((x) => x);

    if (result) return;

    return appendAndMatch(line, newSequences, letterOptions);
};

const matchSequence = (input, sequence) => {
    const sequenceToMatch = repeatSequenceForLength(sequence, input.length);

    for (let index = 0; index < input.length; index++) {
        const letter = input[index];
        const sequenceLetter = sequenceToMatch[index];

        if (letter != "?" && letter != sequenceLetter) {
            return false;
        }
    }

    return true;
};

const repeatSequenceForLength = (sequence, length) => {
    const repeatCount = Math.ceil(length / sequence.length);

    return sequence.repeat(repeatCount).slice(0, length);
};

const run = (input) => {
    const processedInput = processRawInput(input);
    const result = solve(processedInput);
    return result;
};

module.exports = { solvePart, solve, run, repeatSequenceForLength };
