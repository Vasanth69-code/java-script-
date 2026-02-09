let input = document.querySelector("input")
function addvalue(element_value){
    input.value += element_value
}
function clearvalue(){
    input.value = ""
}
function deleteelement(){
    input.value = input.value.slice(0,-1)

}
function equal_oper(){

    input.value = eval(input.value)
    
}