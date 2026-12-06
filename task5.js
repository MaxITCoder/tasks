let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(numbers.length);
numbers.push(50);
console.log(numbers);

for (const number of numbers) {
  if (number % 2 === 0) {
    console.log(number);
  }
}

console.log(numbers[20]);
