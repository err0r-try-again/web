console.log("Hello, JavaScript!");

console.log("\nЗадание 3.1. Создание переменных");

const studentName = "Иван Петров";
let studentAge = 19;
let course = 2;
let averageGrade = 4.5;
const isStudent = true;

console.log("Имя студента:", studentName);
console.log("Возраст:", studentAge);
console.log("Курс:", course);
console.log("Средний балл:", averageGrade);
console.log("Факт обучения:", isStudent);

studentAge = 20;
console.log("Обновлённый возраст:", studentAge);

course = 3;
console.log("Обновлённый курс:", course);

console.log("\nЗадание 3.2. Определение типов данных");

console.log("typeof studentName:", typeof studentName);
console.log("typeof studentAge:", typeof studentAge);
console.log("typeof course:", typeof course);
console.log("typeof averageGrade:", typeof averageGrade);
console.log("typeof isStudent:", typeof isStudent);

console.log("\nЗадание 4.1. Арифметические операторы");

let a = 15;
let b = 4;

console.log("a + b =", a + b);
console.log("a - b =", a - b);
console.log("a * b =", a * b);
console.log("a / b =", a / b);
console.log("a % b =", a % b);
console.log("a ** 2 =", a ** 2);

console.log("\nЗадание 4.2. Операторы присваивания");

let number = 10;
console.log("Начальное значение:", number);

number += 5;
console.log("После += 5:", number);

number -= 3;
console.log("После -= 3:", number);

number *= 2;
console.log("После *= 2:", number);

number /= 4;
console.log("После /= 4:", number);

number++;
console.log("После ++:", number);

number--;
console.log("После --:", number);

console.log("\nЗадание 4.3. Операторы сравнения");

let firstNumber = 20;
let secondNumber = 15;
let thirdNumber = "20";

console.log("firstNumber > secondNumber:", firstNumber > secondNumber);
console.log("firstNumber < secondNumber:", firstNumber < secondNumber);
console.log("firstNumber === secondNumber:", firstNumber === secondNumber);
console.log("firstNumber == thirdNumber:", firstNumber == thirdNumber);
console.log("firstNumber === thirdNumber:", firstNumber === thirdNumber);
console.log("firstNumber !== thirdNumber:", firstNumber !== thirdNumber);

console.log("\nЗадание 4.4. Логические операторы");

let age = 20;
let hasStudentCard = true;
let isWeekend = false;
let isHoliday = true;
let isActive = true;

console.log("Возраст >= 18 И есть студенческий билет:", age >= 18 && hasStudentCard);
console.log("Выходной ИЛИ праздничный день:", isWeekend || isHoliday);
console.log("Студент НЕ является активным пользователем:", !isActive);

console.log("\nЗадание 5.1. Проверка возраста");

let userAge;

for (const testAge of [17, 18, 19]) {
  userAge = testAge;
  if (userAge >= 18) {
    console.log(`Возраст ${userAge}: Доступ разрешён`);
  } else {
    console.log(`Возраст ${userAge}: Доступ запрещён`);
  }
}

console.log("\nЗадание 5.2. Определение результата экзамена");

let score;

for (const testScore of [95, 82, 67, 45, -10, 110, 89.5]) {
  score = testScore;

  if (!Number.isInteger(score) || score < 0 || score > 100) {
    console.log(`Баллы (${score}): Некорректное значение. Введите целое число от 0 до 100.`);
  } else if (score >= 90) {
    console.log(`Баллы (${score}): Отлично`);
  } else if (score >= 75) {
    console.log(`Баллы (${score}): Хорошо`);
  } else if (score >= 60) {
    console.log(`Баллы (${score}): Удовлетворительно`);
  } else {
    console.log(`Баллы (${score}): Экзамен не сдан`);
  }
}

console.log("\nЗадание 6.1. Цикл for (от 1 до 20)");

for (let i = 1; i <= 20; i++) {
  console.log(i);
}

console.log("\nЗадание 6.2. Вычисление суммы чисел от 1 до 100");

let sumFor = 0;
for (let i = 1; i <= 100; i++) {
  sumFor += i;
}
console.log("Сумма чисел от 1 до 100:", sumFor);

console.log("\nЗадание 6.3. Цикл while (от 1 до 10 и их сумма)");

let counter = 1;
let sumWhile = 0;

while (counter <= 10) {
  console.log(counter);
  sumWhile += counter;
  counter++;
}
console.log("Сумма чисел от 1 до 10:", sumWhile);

console.log("\nЗадание 6.4. Часть А. Оператор break");

for (let i = 1; i <= 10; i++) {
  if (i === 6) {
    break;
  }
  console.log(i);
}

console.log("\nЗадание 6.4. Часть Б. Оператор continue");

for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    continue;
  }
  console.log(i);
}
