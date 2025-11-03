const fs = require("fs");

function sumNumbers(filePath) {
  const data = fs.readFileSync(filePath, "utf8").trim().split("\n").map(Number);
  return data.reduce((a, b) => a + b, 0);
}

function findHighestAndLowest(filePath) {
  const data = fs.readFileSync(filePath, "utf8").trim().split("\n").map(Number);
  return {
    highest: Math.max(...data),
    lowest: Math.min(...data),
  };
}

function averageNumbers(filePath) {
  const data = fs.readFileSync(filePath, "utf8").trim().split("\n").map(Number);
  const sum = data.reduce((a, b) => a + b, 0);
  return sum / data.length;
}

module.exports = { sumNumbers, findHighestAndLowest, averageNumbers };

//Quick check
if (require.main === module) {
  console.log(sumNumbers("data/sample-numbers.txt"));
  console.log(findHighestAndLowest("data/sample-numbers.txt"));
  console.log(averageNumbers("data/sample-numbers.txt"));
}
