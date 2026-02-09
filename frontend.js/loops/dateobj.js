//date.getFullYear 
let date = new Date()
console.log(date);//2023-10-04T13:31:14.715Z
console.log(date.getDate());// 4 gives the current date


console.log(date.getFullYear());// 2023 gives the current year 
console.log(date.getMonth());// 9 gives the current month 
// 0-11
// 0 = jan
// 1 = feb
// 2 = mar

// 3 = apr
// 4 = may


// 5 = jun
// 6 = jul
// 7 = aug
// 8 = sep
// 9 = oct
// 10 = nov
// 11 = dec
console.log(date.getHours());
console.log(date.getMinutes());
console.log(date.getSeconds());
console.log(date.getMilliseconds()); 

console.log(date.getTime());// 1696422674715 gives the current time in milliseconds
console.log(date.getTimezoneOffset());// -330 gives the current timezone offset in minutes
console.log(date.getUTCDate());// 4 gives the current date in UTC
console.log(date.getUTCHours());// 13 gives the current hours in UTC
console.log(date.getUTCMinutes());// 31 gives the current minutes in UTC
console.log(date.getUTCSeconds());// 14 gives the current seconds in UTC
console.log(date.getUTCMonth());// 9 gives the current month in UTC
console.log(date.getUTCFullYear());// 2023 gives the current year in UTC
console.log(date.getUTCDate());// 4 gives the current date in UTC
console.log(date.getUTCDate());// 4 gives the current date in UTC
console.log(date.getUTCDate());// 4 gives the current date in UTC


date.setFullYear(2025);
console.log(date);// 2025-10-04T13:31:14.715Z 
console.log(date.getFullYear());// 2025 gives the current year 

console.log(date.setDate(10));// 2025-10-10T13:31:14.715Z
console.log(date.getDate());// 10 gives the current date
console.log(date.setMonth(5));// 2025-05-10T13:31:14.715Z
console.log(date.getMonth());// 5 gives the current month
console.log(date.setHours(5));// 2025-05-10T05:31:14.715Z

console.log(date.toLocaleDateString());// 10/5/2025 gives the current date in local format
console.log(date.toLocaleTimeString());// 5:31:14 AM gives the current time in local format
console.log(date.toLocaleString());// 10/5/2025, 5:31:14 AM gives the current date and time in local format
console.log(date.toString());// Fri Oct 05 2025 05:31:14 GMT+0530 (India Standard Time) gives the current date and time in string format
console.log(date.toDateString());// Fri Oct 05 2025 gives the current date in string format 
console.log(date.toTimeString());// 05:31:14 GMT+0530 (India Standard Time) gives the current time in string format 


console.log(date.toISOString());// 2025-10-05T00:01:14.715Z gives the current date and time in ISO format 



