//date objects 
// math objects 

// math .abs
console.log(Math.abs(-5));// 5 gives the absolute value of the number 
// math.sign 
console.log(Math.sign(-5));// -1 gives the sign of the number
console.log(Math.sign(5));// 1  
console.log(Math.sign(0));// 0 

//math.sprt(x)
console.log(Math.sqrt(25));// 5 gives the square root of the number
console.log(Math.sqrt(0));// 0      
console.log(Math.sqrt(-25));// NaN gives the square root of negative number
// math.cbrt(x)
console.log(Math.cbrt(27));// 3 gives the cube root of the number
console.log(Math.cbrt(-27));// -3 gives the cube root of negative number
console.log(Math.cbrt(0));// 0 gives the cube root of zero number 

// math.pow(x,y) 
// math.pow(2,3) = 2*2*2 = 8
console.log(Math.pow(2,3));// 8 gives the power of the number
console.log(Math.pow(2,0));// 1 gives the power of zero number 
console.log(Math.pow(0,2));// 0 gives the power of zero number
console.log(Math.pow(0,0));// 1 gives the power of zero number 

//min & max 
console.log(Math.min(1,2,3,4,5));// 1 gives the minimum value of the number 
console.log(Math.max(1,2,3,4,5));// 5 gives the maximum value of the number
let arr = [1,3587,35346,54,3546,435,553]
console.log(Math.min(...arr));// 1 gives the minimum value of the number
console.log(Math.max(...arr,100,5,5824252));// 5824252 gives the maximum value of the number


// math.random()
console.log(Math.random());// gives the random number between 0 to 1 //some values
// 0.1234567890123456789 
let randomvar = Math.random()
console.log(randomvar.toFixed(2));// 0.1234567890123456789
// 0.12 

//math.ceil(x)
console.log(Math.ceil(5.4));// 6 gives the ceiling value of the number  
console.log(Math.ceil(5.9));// 6 gives the ceiling value of the number

//math.floor(x)
console.log(Math.floor(5.4));// 5 gives the floor value of the number
console.log(Math.floor(5.9));// 5 gives the floor value of the number

//round 
console.log(Math.round(5.4));// 5 gives the round value of the number
console.log(Math.round(5.9));// 6 gives the round value of the number 

//math.trunk 
// math.trunc(x)
console.log(Math.trunc(5.4));// 5 gives the trunc value of the number
console.log(Math.trunc(5.92525));// 5 gives the trunc value of the number











 


