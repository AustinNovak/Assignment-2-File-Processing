const { countWords, findLongestWord, countLines } = require("../src/textAnalyzer");

describe("Text Analyzer", () => {
  const file = "data/sample-text.txt";

  test("counts total words", () => {
    expect(countWords(file)).toBeGreaterThan(0);
  });

  test("finds the longest word", () => {
    const word = findLongestWord(file);
    expect(typeof word).toBe("string");
    expect(word.length).toBeGreaterThan(0);
  });

  test("counts total lines", () => {
    expect(countLines(file)).toBeGreaterThan(0);
  });
});
