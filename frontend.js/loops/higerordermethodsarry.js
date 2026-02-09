// higher order methods
let fruits = ["apple",'mango',"banana","starberry"];
fruits.forEach(printfruits)
function printfruits(i,A,c){ // current elements , index , size of the array 
    console.log(i,A,c)

}
// map 
fruits.map(function(currentelememt , index, totalarray){
     console.log(currentelememt,index)
})
