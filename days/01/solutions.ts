import { resolve } from "node:path";
import { inputStringToArray } from "../../utils";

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

const getSortedCounts = (listOfNumbers: number[], dir: "asc" | "desc") => {
  const numberCounts: Record<number, number> = {};

  for (const num of listOfNumbers) {
    if (numberCounts[num]) {
      numberCounts[num] += 1;
    } else {
      numberCounts[num] = 1;
    }
  }

  // console.log(numberCounts);

  const sortedCounts = Object.entries(numberCounts).sort((a, b) => {
    const aCount = a[1];
    const bCount = b[1];

    if (dir === "desc") return bCount - aCount;
    if (dir === "asc") return aCount - bCount;

    throw new Error("Dir?");
  });

  return sortedCounts;
};

const multiplyNumbers = (input: number[]) =>
  input.reduce((acc, curr) => {
    return acc * curr;
  }, 1);

const part1 = (listOfNumbers: number[]) => {
  const sortedCounts = getSortedCounts(listOfNumbers, "desc");
  const topThree = sortedCounts.slice(0, 3).map(([num]) => +num);

  console.log(topThree);
  return multiplyNumbers(topThree);
};

const part2 = (listOfNumbers: number[]) => {
  const sortedCounts = getSortedCounts(listOfNumbers, "asc");
  const bottomThree = sortedCounts.slice(0, 3).map(([num]) => +num);

  console.log(bottomThree);
  return multiplyNumbers(bottomThree);
};

//
const exampleInput = inputStringToArray(EXAMPLE_INPUT);
const realInput = inputStringToArray(
  await Bun.file(resolve(import.meta.dirname, "./input.txt")).text(),
);
//
//

console.log("Example, pt 1");
const exampleAnswer1 = part1(exampleInput);
console.log(exampleAnswer1);

console.log("Real, pt1");
const realAnswer1 = part1(realInput);
console.log(realAnswer1);

console.log("Example, pt 2");
const exampleAnswer2 = part2(exampleInput);
console.log(exampleAnswer2);

console.log("Real, pt2");
const realAnswer2 = part2(realInput);
console.log(realAnswer2);
