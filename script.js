/*
arrow function
syn:
let arro= ()=>{
        block of code
    }
    arro()

immediatly invoke functin
    syn:
        (anonymous function)()
*/


let arrow=()=>{
    console.log("arrow function")
}
arrow()


// single line arrow function

let arro=()=>console.log("single line arrow function")
arro()


let sum=(a,b)=>a+b
console.log(sum(10,20))

let msg=mesg=>mesg
console.log(msg("hello"))

let sub=(x,y)=>(x-y) 
console.log(sub(30,20))

let total=(a,b)=>console.log(a+b)
// console.log(total(100,200))
total(200,300)

let mess=greet=>{return "hello welcoem to js"}
console.log(mess())

let message=()=>{return "hello welcoem to js"}
console.log(message())



let fun=(arr)=>{
    let s=0
    for (i=0;i<arr.length-1;i++){
        s+=arr[i]

    }
    console.log(s)
}
fun([1,2,3,4,5,6,7])




// immediatly invoked function


let p1=(
    function (){
        console.log("iiii")
    }
)()
console.log(p1)


let p2=(
    function(a,b){
        console.log(a+b)
    }
)(10,20)
console.log(p2)

let p3=(
    (a,b)=>{
        console.log(a+b)
    }
)(30,30)
console.log(p3)

let value=(function (){return "f values"})()
console.log(value)


function named(name){
    console.log(name.toUpperCase())

}
named("premchand")

let fn= function (name){
    console.log(name.toUpperCase())
}
fn("premchand")
let arr=(name)=>{
    console.log(name.toUpperCase())
}
arr("premchand")

let ar=(
    function (name){
        console.log(name.toUpperCase())
    }
    
)("premchand")

console.log(ar)



var sayHello = function(){ console.log('Hello'); }
sayHello()