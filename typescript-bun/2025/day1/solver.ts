import { inputToLineArray } from "../../utils/readInput";

const useTestFile = true;

type Instruction = ["L" | "R", number];

const numDials = 99;

const input = await inputToLineArray(2025, 1, useTestFile);

const instructions: Instruction[] = input
  .map(line => [line[0], Number(line.slice(1))])
  .filter(
    (instruction): instruction is Instruction =>
      instruction[0] === "L" || instruction[0] === "R"
  );

const getAdjustedValueForInstruction = ([direction, value]: Instruction) =>
  direction === "R" ? value % (numDials + 1) : 100 - (value % (numDials + 1));

let part1Password = 0;
let part1CurrentLocation = 50;
const part1Locations: number[] = [];

const part1 = () => {
  instructions.forEach(instruction => {
    // Convert all "left" instructions to equivalent "right" ones, and eliminate any extra turns
    const adjustedValue = getAdjustedValueForInstruction(instruction);

    const sum = part1CurrentLocation + adjustedValue;

    part1CurrentLocation = sum > 99 ? sum - 100 : sum;

    part1Locations.push(part1CurrentLocation);

    if (part1CurrentLocation === 0) {
      part1Password++;
    }
  });

  console.log(`part1: ${part1Password}`);
  Bun.write("part1Locations.txt", part1Locations.join("\n"));
};

let part2Password = 0;
let part2CurrentLocation = 50;
const part2Locations: number[] = [];

const part2 = () => {
  instructions.forEach(instruction => {
    const [direction, value] = instruction;
    console.log("🚀 ~ part2 ~ currentLocation:", part2CurrentLocation);
    console.log("🚀 ~ part2 ~ instruction:", instruction);

    let valueWithoutExtraRotations = value;

    // Log any extra rotations (will always cause the dial to point to 0)
    if (value > 99) {
      while (valueWithoutExtraRotations > 99) {
        part2Password++;
        valueWithoutExtraRotations -= 99;
      }
    }

    // Then check whether the movement outside extra rotations would cause the dial to point to 0
    if (
      part2CurrentLocation !== 0 &&
      ((direction === "R" &&
        part2CurrentLocation + valueWithoutExtraRotations > 99) ||
        (direction === "L" &&
          part2CurrentLocation - valueWithoutExtraRotations <= 0))
    ) {
      part2Password++;
      console.log("🚀 ~ part2 ~ password:", part2Password);
    }

    // Convert all "left" instructions to equivalent "right" ones, and eliminate any extra turns
    const adjustedValue = getAdjustedValueForInstruction(instruction);

    const sum = part2CurrentLocation + adjustedValue;

    part2CurrentLocation = sum > 99 ? sum - 100 : sum;

    part2Locations.push(part2CurrentLocation);
  });

  console.log(`part2: ${part2Password}`);
  Bun.write("part2Locations.txt", part2Locations.join("\n"));
};

part1();
part2();
