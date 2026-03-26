let day = "tuesday";
const splitDay = day.split("d") //
console.log(splitDay);  
console.log(splitDay[1].length);
console.log(splitDay[0].trim().length); 

let date = '23';
let nextDate = '27';
const str = date + nextDate;
console.log(str)
const diff = parseInt(nextDate) - parseInt(date);
console.log(diff)

let newQuote = day + " is like Friday"
console.log(newQuote);
const val = newQuote.indexOf("day", 5);
console.log(val);