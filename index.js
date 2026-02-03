const prompt = require("prompt-sync")();

// ========== 1. ODD / EVEN ==========
let num1 = Number(prompt("Masukkan angka untuk cek ganjil/genap: "));
if (num1 % 2 === 0) {
  console.log(num1 + " adalah EVEN number");
} else {
  console.log(num1 + " adalah ODD number");
}

// ========== 2. PRIME CHECK ==========
let num2 = Number(prompt("\nMasukkan angka untuk cek prime: "));
let isPrime = true;

if (num2 <= 1) {
  isPrime = false;
} else {
  for (let i = 2; i <= Math.sqrt(num2); i++) {
    if (num2 % i === 0) {
      isPrime = false;
      break;
    }
  }
}

if (isPrime) {
  console.log(num2 + " adalah PRIME number");
} else {
  console.log(num2 + " adalah NOT prime number");
}

// ========== 3. SUM 1 to N ==========
let N = Number(prompt("\nMasukkan N untuk sum 1..N: "));
let sum = 0;

for (let i = 1; i <= N; i++) {
  sum += i;
}

console.log("Hasil sum 1 sampai " + N + " = " + sum);

// ========== 4. FACTORIAL (pakai hasil sum) ==========
let factorial = 1;

for (let i = 1; i <= N; i++) {
  factorial *= i;
}

console.log("Factorial dari " + sum + " = " + factorial);

// ========== 5. FIBONACCI ==========
let fibN = Number(prompt("\nMasukkan N untuk Fibonacci: "));
let a = 0,
  b = 1;

console.log("Fibonacci:");
for (let i = 2; i <= fibN; i++) {
  let next = a + b;
  a = b;
  b = next;
}
console.log(b);
