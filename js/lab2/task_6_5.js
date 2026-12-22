const student = {
  name: "Иван",
  age: 19,
  course: 2,
  grades: [85, 90, 78, 92]
};

console.log("Все оценки студента:", student.grades);
console.log("Первая оценка студента:", student.grades[0]);

const students = [
  { name: "Анна", age: 19, course: 2 },
  { name: "Дмитрий", age: 20, course: 3 },
  { name: "Елена", age: 18, course: 1 }
];

console.log("Имя первого студента:", students[0].name);
console.log("Номер курса второго студента:", students[1].course);
console.log("Возраст третьего студента:", students[2].age);
