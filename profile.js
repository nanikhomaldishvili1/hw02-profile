//profile.js - my profile card
const firstName = "Mari";
const lastName = "Dolidze";
const birthPlace = "Tbilisi";
const age = 23;
let coveredLectures = 2;
const isStudent = true;
coveredLectures = 3;

let card = `Hello, my name is ${firstName}, i'm ${age} years old, I live in ${birthPlace} and i got covered ${coveredLectures} lectures!`;

console.log(card);

console.log(typeof age);
console.log(typeof birthPlace);
console.log(typeof isStudent);
