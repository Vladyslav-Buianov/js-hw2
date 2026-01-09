const celsius = 32;
const fahrenheit = celsius * 9/5 + 32;
console.log(fahrenheit);
const daysInMonth = 30;
const hoursInMonth = daysInMonth * 24;
const minutesInMonth = hoursInMonth * 60;
console.log(daysInMonth + " days, " + hoursInMonth + " hours, " + minutesInMonth + " minutes.");
let health = 67;
let energy = 134;
health -= 2;
energy -= 2;
console.log("health: " + health + " energy: " + energy);
const totalPrice = 35;
const discount = 10;
const discountedPrice = (100 - discount) / 100 * totalPrice;
console.log(discountedPrice);



const floatString = "45.67"
const parsedFloat = Number.parseFloat(floatString); 
console.log(parsedFloat);
const intString = "123";
const parsedInt = Number.parseInt(intString);
console.log(parsedInt);



const integer = 42;
const stringNumber = "256";
const convertedInt = Number.parseInt(stringNumber);
console.log(convertedInt);
const convertedString = toString(integer);
console.log(convertedString);