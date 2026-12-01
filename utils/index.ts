export const inputStringToArray = (input: string): number[] => {
  return input
    .trim()
    .split("\n")
    .map((char) => +char);
};
