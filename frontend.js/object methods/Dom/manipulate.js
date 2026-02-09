function manipulate(){
    let newele = document.createElement("li")
    // console.log(newele);
    // newele.innerText="manipulating phase";
    // newele.innerHTML="<a> link </a> manipulating phase1";
    // newele.textContent="manipulating phase2"; 

    let input = document.querySelector("input");
    // console.log(input.value);
    
    newele.innerText = input.value 

    console.log(newele); 

    let orderlist = document.querySelector("ol");
    orderlist.append("textnode")
    orderlist.append(newele)


    // orderlist.insertBefore(newele,orderlist.children[2])
    // orderlist.replaceChild(newele,orderlist.children[2])
    // orderlist.removeChild(orderlist.children[0])
    // orderlist.remove()


    newele.style.color="green"
    orderlist.prepend(newele)
}