if (1 > 0) {
  console.log("1 is greater than 0");
}

let age = 10;
let legalDrivingAge = 17;

if (age > legalDrivingAge) {
  console.log("You can drive!");
}

let isRoadLegal = false;

age = 18;

if (age > legalDrivingAge) {
  isRoadLegal = true;
}
console.log("Am I road legal?", isRoadLegal);

age = 17;
if (age > legalDrivingAge) {
  console.log("You're old enough to drive");
} else if (age === legalDrivingAge) {
  console.log("You're just old enough to drive");
} else {
  console.log("You can't drive yet!");
}

let movieAge = 17;
let movieRating = "PG";

if (age > 17) {
  console.log("You can watch any movie");
} else if (age === 17) {
  if (movieRating === "PG") {
    console.log("You can watch the movie");
  }
}
