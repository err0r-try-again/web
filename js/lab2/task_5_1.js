const grades = [85, 90, 75, 95, 80];

console.log("Весь массив:", grades);
console.log("Первый элемент:", grades[0]);
console.log("Третий элемент:", grades[2]);
console.log("Последний элемент:", grades[grades.length - 1]);
console.log("Количество элементов:", grades.length);

grades[0] = 100;
console.log("После изменения первого элемента:", grades);
console.log("Несуществующий индекс grades[10]:", grades[10]);
