//arrays
let data1 = [10,20,30,"hello",true]
let data2= [50,60,70,"nikhil",false]
let newdata = [0,...data1,40,...data2]
console.log(newdata)

//data looping
let data3 = [10,20,30,40]
for (let i = 0;i<data3.length;i++){
    console.log(data3[i])
}
//push and pop data
let data4 = [10,20,30,40]
data4.push(100)
console.log(data4)

let data5 = [10,20,30,40]
data5.pop() 
console.log(data5)

//shift and unshift
let data6=[10,20,30,40]
data6.shift() // removing data from first of the list
console.log(data6)

let data7 = [10,20,30,40]
data7.unshift(40) //adding data at end
console.log(data7)