const grades = [85, 90, 75, 95, 80];

console.log("Цикл for:");
for (let i = 0; i < grades.length; i++) {
  console.log(`Индекс ${i}: ${grades[i]}`);
}

console.log("Цикл for...of:");
for (const grade of grades) {
  console.log(grade);
}
