const students = [
  {
    name: "Анна Иванова",
    age: 19,
    course: 2,
    grades: [85, 90, 95]
  },
  {
    name: "Иван Петров",
    age: 20,
    course: 2,
    grades: [70, 75, 80]
  },
  {
    name: "Мария Смирнова",
    age: 19,
    course: 3,
    grades: [95, 90, 100]
  },
  {
    name: "Дмитрий Соколов",
    age: 21,
    course: 4,
    grades: [80, 85, 88]
  }
];

console.log(students);

function calculateAverage(grades) {
  if (grades.length === 0) {
    return 0;
  }

  let sum = 0;
  grades.forEach((grade) => {
    sum += grade;
  });

  return (sum / grades.length).toFixed(2);
}

function renderStudents() {
  const tableBody = document.getElementById("studentsTableBody");
  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    const average = calculateAverage(student.grades);
    const gradesText = student.grades.join(", ");

    tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.course}</td>
        <td>${average}</td>
        <td>${gradesText}</td>
      </tr>
    `;
  });
}

renderStudents();
