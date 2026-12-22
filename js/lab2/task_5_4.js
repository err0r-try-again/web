const grades = [85, 90, 75, 95, 80];
let sum = 0;

for (const grade of grades) {
  sum += grade;
}

const average = sum / grades.length;
console.log("Сумма оценок:", sum);
console.log("Средний балл:", average);
