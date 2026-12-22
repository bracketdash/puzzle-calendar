import fs from "fs";

// A solution for every date, chosen so that the fewest squares change, in all,
// from one day to the next. Run validDates.js first (with --leapYear, so that
// February 29 is on the path), then this, then prettyBestPath.js.

const solutions = JSON.parse(
  fs.readFileSync(new URL("../generated/allSolutions.json", import.meta.url))
);

const validDates = JSON.parse(
  fs.readFileSync(new URL("../generated/validDates.json", import.meta.url))
);

/** How many of the 43 squares differ between two solutions. */
function changes(a, b) {
  let score = 0;
  for (let i = 0; i < 43; i++) {
    if (a[i] !== b[i]) {
      score++;
    }
  }
  return score;
}

// Day by day: the lowest total that ends at each of the day's solutions, and
// which of the day before's solutions it came from.
let totals = solutions[validDates[0]].map(() => 0);
const cameFrom = [null];
for (let day = 1; day < validDates.length; day++) {
  const before = solutions[validDates[day - 1]];
  const from = [];
  const next = solutions[validDates[day]].map((solution, index) => {
    let lowest = Infinity;
    before.forEach((earlier, earlierIndex) => {
      const total = totals[earlierIndex] + changes(earlier, solution);
      if (total < lowest) {
        lowest = total;
        from[index] = earlierIndex;
      }
    });
    return lowest;
  });
  totals = next;
  cameFrom.push(from);
}

// Walk back from the best ending.
const lowestScore = Math.min(...totals);
const path = [totals.indexOf(lowestScore)];
for (let day = validDates.length - 1; day > 0; day--) {
  path.unshift(cameFrom[day][path[0]]);
}

fs.writeFileSync("./generated/bestPath.json", JSON.stringify(path), {
  encoding: "utf8",
});
console.log(
  `Saved path to bestPath.json: ${lowestScore} squares change over ${validDates.length} days`
);
