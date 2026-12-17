let sumNumber = 10;
let tableNumber = 5;
let primeNumber = 17;
let factorNumber = 153;
let digitNumber = 139;
let armstrongNumber = 153;

let sum = 0;
for (let i = 1; i <= sumNumber; i++) {
  sum = sum + i;
}
let sumResult = "Sum of first " + sumNumber + " numbers: " + sum;
console.log(sumResult);
document.getElementById("sum").textContent = sumResult;

let tableResult = "";
for (let i = 1; i <= 10; i++) {
  tableResult = tableResult + tableNumber + " x " + i + " = " + (tableNumber * i) + "\n";
}
console.log("Table of " + tableNumber + ":\n" + tableResult);
document.getElementById("table").textContent = tableResult.trim();

let count = 0;
for (let i = 1; i <= primeNumber; i++) {
  if (primeNumber % i === 0) {
    count++;
  }
}
let primeResult = "Is " + primeNumber + " a prime number? " + (count === 2 ? "Yes" : "No");
console.log(primeResult);
document.getElementById("prime").textContent = primeResult;

let factors = "";
for (let i = 1; i <= factorNumber; i++) {
  if (factorNumber % i === 0) {
    if (factors !== "") {
      factors = factors + ", ";
    }
    factors = factors + i;
  }
}
let factorResult = "Factors of " + factorNumber + ": " + factors;
console.log(factorResult);
document.getElementById("factors").textContent = factorResult;

let temp = digitNumber;
let digitSum = 0;
while (temp > 0) {
  digitSum = digitSum + (temp % 10); // take the last digit
  temp = Math.floor(temp / 10);      // remove the last digit
}
let digitResult = "Sum of digits of " + digitNumber + ": " + digitSum;
console.log(digitResult);
document.getElementById("digits").textContent = digitResult;

let num = armstrongNumber;
let cubeSum = 0;
while (num > 0) {
  let digit = num % 10;
  cubeSum = cubeSum + digit * digit * digit;
  num = Math.floor(num / 10);
}
let armstrongResult = "Is " + armstrongNumber + " an Armstrong number? " + (cubeSum === armstrongNumber ? "Yes" : "No");
console.log(armstrongResult);
document.getElementById("armstrong").textContent = armstrongResult;
