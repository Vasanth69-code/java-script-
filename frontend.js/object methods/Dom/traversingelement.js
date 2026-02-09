//parent 

function traversing(){
    let getparent = document.querySelector(".child")
console.log(getparent.parentElement);
console.log(getparent.parentNode);

let getpar = document.querySelector("html");
console.log(getpar.parentNode);
}

traversing();
 









let getparent = document.querySelector(".child")
console.log(getparent.parentElement);
console.log(getparent.parentNode);

let getpar = document.querySelector("html");
console.log(getpar.parentNode);

//node --> element node , text node, attributes node
//child 
function select(){
   let getElementsByClass= document.querySelector(".parent")  
   console.log(getElementsByClass.childElementCount);
   console.log(getElementsByClass.childNodes);
    console.log(getElementsByClass.children);
    console.log(getElementsByClass.firstChild);
    console.log(getElementsByClass.firstElementChild);
    console.log(getElementsByClass.lastChild);
    console.log(getElementsByClass.lastElementChild);
    console.log(getElementsByClass.previousSibling);
}

function selectslibing(){
    let child1 = document.querySelector(".child")

    console.log(child1.nextSibling);
    console.log(child1.nextElementSibling);
    console.log(child1.parentElement);
    //pakakum.
    
}

