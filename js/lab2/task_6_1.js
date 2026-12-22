const student = {
  name: "Иван",
  age: 19,
  course: 2,
  faculty: "Информатика",
  averageGrade: 4.5
};

console.log("Через точку:");
console.log("name:", student.name);
console.log("age:", student.age);
console.log("course:", student.course);
console.log("averageGrade:", student.averageGrade);

console.log("Через квадратные скобки:");
console.log("name:", student["name"]);
console.log("age:", student["age"]);
console.log("course:", student["course"]);
console.log("averageGrade:", student["averageGrade"]);
