const students = ["Иван", "Мария"];
console.log("Исходный массив:", students);

students.push("Александр");
console.log("После push('Александр'):", students);

students.pop();
console.log("После pop():", students);

students.unshift("Пётр");
console.log("После unshift('Пётр'):", students);

students.shift();
console.log("После shift():", students);

console.log("Есть ли 'Мария':", students.includes("Мария"));
console.log("Есть ли 'Анна':", students.includes("Анна"));
