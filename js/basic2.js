let num = 42;

let str1 = String(num);
console.log("using String():",str1);

let str2 = num.toString();
console.log("using .toString():",str2);

let str3 = `${num}`;
console.log("using Template Literals:", str3);