let num1 = 4.7;
let num2 = 3.1;
let num3 = 3.9;

console.log(`Math.round(4.7):`,Math.round(num1));
console.log(`Math.ceil(3.1):`,Math.ceil(num2));
console.log(`Math.floor(3.9):`,Math.floor(num3));
console.log(`Math.max(4,7,2):`,Math.max(4,7,2));
console.log(`Math.min(4,7,2):`,Math.min(4,7,2));
console.log(`Math.random():`,Math.random());
console.log(`Math.pow(2,3):`,Math.pow(2,3));
console.log(`Math.sqrt(16):`,Math.sqrt(16));

const fourDigitOTP = Math.floor(Math.random() * 9000);

const sixDigitOTP = Math.round(Math.random() * 900000);

console.log(`Generated 4 Digit OTP:`,fourDigitOTP);

console.log(`Generated 6 Digit OTP:`,sixDigitOTP);