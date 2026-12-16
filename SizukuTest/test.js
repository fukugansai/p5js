const numbers = [3, 10, 7, 12, 5];

const result1 = numbers.map(n => n+1);
const result = result1.filter(n => n < 10);

console.log(result); // [3, 7, 5]