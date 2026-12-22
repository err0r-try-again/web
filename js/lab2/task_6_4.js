const student = {
  name: "Иван",
  age: 19,
  course: 2,
  faculty: "Информатика",
  averageGrade: 4.5,
  sayHello() {
    console.log(`Привет! Меня зовут ${this.name}`);
  }
};

student.sayHello();
