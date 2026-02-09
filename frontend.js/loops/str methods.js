//charAt 

let str = "hellow world";
console.log(str.charAt(-1)) // negative indexing is not possible
console.log(str.charAt(2))
console.log(str.charAt(str.length-1)) 

//charcodeAt 
let str1 = "jAvascript";
console.log(str1.charCodeAt(-1)) // negative idex not possible // Nan
console.log(str1.charCodeAt(1)) // negative idex not possible

//concat 
let str3 = str.concat(" ",str1)
console.log(str3);

//includes 
let str4 = "single threaded"
console.log(str4.includes("i",0)) // true // includes(searchString: string, position?: number):

// indexOf 
let str5 = "string five";
console.log(str5.indexOf("f",3)); // if the char not in the str return -1 

// lastindexOf 
let str6 = "lastindexof";
console.log(str6.lastIndexOf("o",5));

//repeat 
let str7 = "javascript";
console.log(str7.repeat(3)); 

// replace / replaceAll 
let str8 = "js is a  scripting language"
console.log(str8.replace("js","javascript"));
// replaceall 
console.log(str8.replaceAll("js","hama"))


// slice index
let str9 = "single thread"

console.log(str9.slice(3));
console.log(str9.slice(3,8));

//substring & substr method  is similar to the slice method 
let str10 = "single thread "
console.log(str10.substring(3)); 
console.log(str10.substring(-3)); // its take the index value as 0  // single thread 
console.log(str10.substring(8,0));// its take the index if the value of start index is greater than the end index its revese the value or swap 

// split 
let str11 = "my name is universe-father called sivan"
console.log(str11.split(" "));

console.log(str11.split(" ",2));

//starstwith 
let str12 = "hi jokjjhgfkajsc "
console.log(str12.startsWith("h",2)) // false 
console.log(str12.startsWith("hi",2)) // true 
console.log(str12.startsWith("j",4)) // true 
c
// endswith 
console.log(str12.endsWith("c"))

//tolowercase 

console.log(str12.toLowerCase())
console.log(str12.toUpperCase());

//trim 
console.log(str12.trim())


// trimstart // trimleft //trimright // trimend

console.log(str12.trimStart());
console.log(str12.trimLeft());
console.log(str12.trimEnd());
console.log(str12.trimRight());







