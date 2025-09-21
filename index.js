// Assignment 5: Quiz Score Analyzer
// 1. Array of students with their quiz answers (true = correct, false = incorrect)
const students = [
  { name: "Ali",   answers: [true, false, true, true, true] },
  { name: "Sara",  answers: [true, true, true, false, true] },
  { name: "Omar",  answers: [false, false, true, false, true] },
  { name: "Aisha", answers: [true, true, true, true, true] }
];

// Variables for class statistics
let totalPercent = 0;
let highestScore = 0;
let lowestScore = 100;
let passedCount = 0;

// 2. Loop through each student
for (const student of students) {
  let correctCount = 0;

  // 3. Nested loop to count correct answers
  for (const answer of student.answers) {
    if (answer === true) {
      correctCount++;
    }
  }

  // 4. Calculate percentage
  const totalQuestions = student.answers.length;
  const percentage = (correctCount / totalQuestions) * 100;

  // 5. Assign letter grade
  let grade;
  if (percentage >= 90) {
    grade = "A";
  } else if (percentage >= 80) {
    grade = "B";
  } else if (percentage >= 70) {
    grade = "C";
  } else if (percentage >= 60) {
    grade = "D";
  } else {
    grade = "F";
  }

  // Track class statistics
  totalPercent += percentage;
  if (percentage > highestScore) highestScore = percentage;
  if (percentage < lowestScore)  lowestScore  = percentage;
  if (percentage >= 60) passedCount++;

  // Output individual results
  console.log(`${student.name}: ${correctCount}/${totalQuestions} correct, ` +
              `${percentage.toFixed(1)}%, Grade: ${grade}`);
}

// 6. Calculate class average
const classAverage = totalPercent / students.length;

// Display class summary
console.log("\nClass Statistics:");
console.log(`Average Score: ${classAverage.toFixed(1)}%`);
console.log(`Highest Score: ${highestScore.toFixed(1)}%`);
console.log(`Lowest Score: ${lowestScore.toFixed(1)}%`);
console.log(`Students Passed (≥60%): ${passedCount}`);
