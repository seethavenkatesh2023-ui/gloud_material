const fullDate = new Date().toString();
const dateonly = new Date().toDateString();
const timeOnly = new Date().toTimeString();
const isoFormet = new Date().toISOString();

console.log("Full Date:",fullDate);
console.log("DAte Only:",dateonly);
console.log("Time Only:",timeOnly);
console.log("ISO Formet:",isoFormet);

const today = new Date();

const day = today.getDate();
const month = today.getMonth() +1;
const year = today.getFullYear();

const hours = today.getHours();
const minutes = today.getMinutes();
const seconds = today.getSeconds();

const formattedDateTime = `${day}/ ${month}/${year}/${hours}:${minutes}:${seconds}`;
console.log(`Formatted Date and Time :`, formattedDateTime);
