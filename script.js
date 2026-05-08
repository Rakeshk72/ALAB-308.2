// ALAB 308.2.1: Control Flow

// =======================
// Part 1: Growing Pains
// =======================

const PI = 3.1415;
const radius = 5;
const area = PI * radius * radius;
const spacePerPlant = 0.8;
const startingPlants = 20;

const maxCapacity = area / spacePerPlant;

console.log("Garden area:", area.toFixed(2));
console.log("Maximum plant capacity:", Math.floor(maxCapacity));

function checkGrowth(weeks) {
  const plantCount = startingPlants * 2 ** weeks;

  console.log(`\nAfter ${weeks} week(s):`);
  console.log(`Plant count: ${plantCount}`);

  if (plantCount > maxCapacity * 0.8) {
    console.log("Recommendation: Prune the plants.");
  } else if (plantCount >= maxCapacity * 0.5 && plantCount <= maxCapacity * 0.8) {
    console.log("Recommendation: Monitor the plants.");
  } else {
    console.log("Recommendation: Plant more plants.");
  }
}

checkGrowth(1);
checkGrowth(2);
checkGrowth(3);


// =======================
// Part 2: Thinking Bigger
// =======================

const startingPlantsBig = 100;
const weeksBig = 10;

const plantsAfter10Weeks = startingPlantsBig * 2 ** weeksBig;
const requiredArea = plantsAfter10Weeks * spacePerPlant;
const additionalSpace = requiredArea - area;
const newRadius = Math.sqrt(requiredArea / PI);

console.log("\nPart 2: Thinking Bigger");
console.log(`Plants after 10 weeks: ${plantsAfter10Weeks}`);
console.log(`Required area: ${requiredArea.toFixed(2)} square meters`);
console.log(`Additional space needed: ${additionalSpace.toFixed(2)} square meters`);
console.log(`New radius needed: ${newRadius.toFixed(2)} meters`);


// =======================
// Part 3: Errors in Judgement
// =======================

try {
  const plantsInOriginalGarden = 100;
  const requiredSpace = plantsInOriginalGarden * spacePerPlant;

  if (requiredSpace > area) {
    throw new Error(
      `Error: Not enough space. Required space is ${requiredSpace.toFixed(2)} square meters, but available space is only ${area.toFixed(2)} square meters.`
    );
  }

  console.log("There is enough space for the plants.");
} catch (error) {
  console.log("\nPart 3: Errors in Judgement");
  console.log(error.message);
}