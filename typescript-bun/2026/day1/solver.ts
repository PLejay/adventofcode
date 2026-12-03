import { inputToLineArray } from "../../utils/readInput";

const input = await inputToLineArray(2026, 1, false);
const containerIds: number[] = input.map(Number);

const NUM_IDS = 3;

const solver = () => {
  const containerIdFrequencyMap = new Map<number, number>();

  containerIds.forEach(id => {
    const frequency = containerIdFrequencyMap.getOrInsert(id, 0);
    containerIdFrequencyMap.set(id, frequency + 1);
  });
  console.log(
    "🚀 ~ part1Solver ~ containerIdFrequencyMap:",
    containerIdFrequencyMap
  );

  const sortedIds = containerIdFrequencyMap
    .entries()
    .toArray()
    .sort((a, b) => (a[1] < b[1] ? 1 : -1))
    .map(([id, _]) => id);

  const idCount = sortedIds.length;
  console.log("🚀 ~ solver ~ sortedIds:", sortedIds);

  const topIds = sortedIds.slice(0, NUM_IDS);
  const bottomIds = sortedIds.slice(idCount - NUM_IDS, idCount);
  console.log("🚀 ~ part1Solver ~ topIds:", topIds);
  console.log("🚀 ~ solver ~ bottomIds:", bottomIds);
  const part1Answer = topIds.reduce((prev, id) => prev * id, 1);
  const part2Answer = bottomIds.reduce((prev, id) => prev * id, 1);

  return { part1: part1Answer, part2: part2Answer };
};

console.log(`solution: ${JSON.stringify(solver())}`);
