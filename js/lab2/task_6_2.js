const student = {
  name: "Иван",
  age: 19,
  course: 2,
  faculty: "Информатика",
  averageGrade: 4.5
};

student.age = 20;
student.course = 3;
student.email = "ivan@example.com";
console.log("После изменения и добавления email:", student);

delete student.email;
console.log("После удаления email:", student);

const laptop = {
  brand: "Lenovo",
  ram: 16
};

laptop.ram = 32;
console.log("Изменённый const-объект:", laptop);
