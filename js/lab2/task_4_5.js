const name = "Иван";

function showStudent() {
  const age = 19;
  console.log("Внутри функции name:", name);
  console.log("Внутри функции age:", age);
}

showStudent();
console.log("Снаружи функции name:", name);

try {
  console.log(age);
} catch (error) {
  console.log("Снаружи функции age:", error.name + ":", error.message);
}
