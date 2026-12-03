export const inputToText = async (
  yearNum: number,
  dayNum: number,
  useTestFile = false
) => {
  const file = Bun.file(
    `../../../../adventofcode-inputs/${yearNum}/day${dayNum}/${
      useTestFile ? "test-input.txt" : "input.txt"
    }`
  );

  return await file.text();
};

export const inputToLineArray = async (
  yearNum: number,
  dayNum: number,
  useTestFile = false
) => {
  const inputJson = await inputToText(yearNum, dayNum, useTestFile);

  return inputJson.split("\n");
};
