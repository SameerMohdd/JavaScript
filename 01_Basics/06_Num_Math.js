const score = 400

const balance = new Number(100)
console.log(balance);

console.log(balance.toString())
console.log(balance.toFixed(2))

const OtherNumber = 122.123456
console.log(OtherNumber.toPrecision(4))

const hundreds = 1000000
console.log(hundreds.toLocaleString("en-IN")) //1,00,00,000 (Indian system)
console.log(hundreds.toLocaleString("de-DE")) //1.000.000 (German system)
console.log(hundreds.toLocaleString("ar-EG")) //١٬٠٠٠٬٠٠٠ (Arabic system)

const Max_Value = Number.MAX_VALUE
console.log(Max_Value)
const Min_Value = Number.MIN_VALUE
console.log(Min_Value)


// ********************************Maths********************************


console.log(Math.abs(-100));
console.log(Math.round(4.2));
console.log(Math.ceil(4.2));
console.log(Math.floor(4.2));

console.log(Math.random());
console.log((Math.random()*10) + 1);
console.log(Math.floor(Math.random()*10) + 1);

const min = 10
const max = 20

console.log(Math.floor(Math.random()*10) + 1 + min);
console.log(Math.floor(Math.random()*(max-min+1)) + min);