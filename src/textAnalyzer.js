const fs = require("fs");

// Count total number of words
function countWords(filePath) {
  const data = fs.readFileSync(filePath, "utf8");
  const words = data.trim().split(/\s+/);
  return words.length;
}

// Find the longest word
function findLongestWord(filePath) {
  const data = fs.readFileSync(filePath, "utf8");
  const words = data.match(/\b\w+\b/g);
  return words.reduce((a, b) => (b.length > a.length ? b : a), "");
}

// Count how many lines are in the file
function countLines(filePath) {
  const data = fs.readFileSync(filePath, "utf8");
  return data.split("\n").length;
}

// Export functions
module.exports = { countWords, findLongestWord, countLines };

// Quick test (just to check locally)
if (require.main === module) {
  console.log(countWords("data/sample-text.txt"));
  console.log(findLongestWord("data/sample-text.txt"));
  console.log(countLines("data/sample-text.txt"));
}
