//functions declaration
function myfun(a,b){
    console.log(a+b)
}
myfun(10,20)

//function expression

const fun = function(a,b){
    console.log(a+b);
}
fun(20,30)

//arrow function
const fun1 = (a,b) => a+b

console.log(fun1(4,6))

const fun2 = (a,b) =>{
    return a+b
}
console.log(fun2(4,5))