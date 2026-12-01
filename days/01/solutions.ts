import { inputStringToArray } from "../../utils";
import { resolve } from "path";

const EXAMPLE_INPUT = `
  57
  57
  55
  57
  76
  78
  57
  45
  43
  78
  43
  76
  43
  78
  57
  45
  57
  76
  43
  43
  76
  `;

const part1 = (listOfNumbers: number[]) => {
  const numberCounts: Record<number, number> = {};

  for (const num of listOfNumbers) {
    if (numberCounts[num]) {
      numberCounts[num] += 1;
    } else {
      numberCounts[num] = 1;
    }
  }

  console.log(numberCounts);

  const sortedCounts = Object.entries(numberCounts).sort((a, b) => {
    const aCount = a[1];
    const bCount = b[1];

    return bCount - aCount;
  });

  console.log(sortedCounts);

  const topThree = sortedCounts.slice(0, 3).map(([num]) => +num);

  console.log(topThree);

  return topThree.reduce((acc, curr) => {
    return acc * curr;
  }, 1);
};

console.log("Example, pt 1");
const exampleInput = inputStringToArray(EXAMPLE_INPUT);
const exampleAnswer = part1(exampleInput);
console.log(exampleAnswer);

console.log("Real, pt1");
const realInput = inputStringToArray(
  await Bun.file(resolve(import.meta.dirname, "./input.txt")).text(),
);
const realAnswer = part1(realInput);
console.log(realAnswer);
