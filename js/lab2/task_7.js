const students = [
  {
    name: "Анна",
    age: 19,
    course: 2,
    grades: [85, 90, 95]
  },
  {
    name: "Иван",
    age: 20,
    course: 2,
    grades: [70, 75, 80]
  },
  {
    name: "Мария",
    age: 19,
    course: 2,
    grades: [95, 90, 100]
  },
  {
    name: "Пётр",
    age: 21,
    course: 3,
    grades: [45, 55, 50]
  }
];

function calculateAverage(grades) {
  if (grades.length === 0) {
    return 0;
  }

  let sum = 0;
  for (const grade of grades) {
    sum += grade;
  }
  return sum / grades.length;
}

function getStatus(average) {
  if (average >= 90) {
    return "Отличная успеваемость";
  } else if (average >= 60) {
    return "Экзамен сдан";
  } else {
    return "Экзамен не сдан";
  }
}

function printStudentsReport(list) {
  for (const student of list) {
    const average = calculateAverage(student.grades);
    const status = getStatus(average);
    console.log(
      `${student.name} (возраст: ${student.age}, курс: ${student.course}) — средний балл: ${average}, статус: ${status}`
    );
  }
}

function findStudentByName(list, targetName) {
  for (const student of list) {
    if (student.name === targetName) {
      return student;
    }
  }
  return null;
}

function getTopStudent(list) {
  if (list.length === 0) {
    return null;
  }

  let topStudent = list[0];
  let maxAverage = calculateAverage(topStudent.grades);

  for (let i = 1; i < list.length; i++) {
    const currentAverage = calculateAverage(list[i].grades);
    if (currentAverage > maxAverage) {
      maxAverage = currentAverage;
      topStudent = list[i];
    }
  }
  return topStudent;
}

function countPassedStudents(list) {
  let count = 0;
  for (const student of list) {
    if (calculateAverage(student.grades) >= 60) {
      count++;
    }
  }
  return count;
}

function removeStudentByName(list, targetName) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].name === targetName) {
      list.splice(i, 1);
      return true;
    }
  }
  return false;
}

console.log("=== Основной отчёт ===");
printStudentsReport(students);

console.log("\n=== Дополнительные возможности ===");
const found = findStudentByName(students, "Иван");
console.log("Поиск студента 'Иван':", found);

const top = getTopStudent(students);
console.log(
  "Студент с максимальным средним баллом:",
  top.name,
  `(${calculateAverage(top.grades)})`
);

console.log("Количество сдавших экзамен:", countPassedStudents(students));

students.push({
  name: "Ольга",
  age: 20,
  course: 2,
  grades: [80, 88, 90]
});
console.log("\nПосле добавления Ольги:");
printStudentsReport(students);

const removed = removeStudentByName(students, "Пётр");
console.log("\nУдаление Петра успешно:", removed);
console.log("Итоговый список студентов:");
printStudentsReport(students);
