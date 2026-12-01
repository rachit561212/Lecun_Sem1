// console.log("Hello")
// // function add(a,b,){
// //     const ans=a+b
// //     return ans
// // }
// // function calc(x,y){
// //     const ans=add(x,y)
// //     console.log(ans)
// // }
// // calc(10,20)





// function add(a,b){
//     const ans=a+b
//     return ans
// }
// function mul(a,b){
//     const ans=a*b
//     return ans
// }
// function checkEven(x,y){
//     if(x%2==0 || y%2==0){
//         return "Yes"
//     }
//     else{
//         return "No"
//     }
// }
// function calc(x,y,z){//Higher order function is the function that accepts function as an argumnet
//     const ans=z(x,y)
//     console.log(ans)
// }
// const m=10
// const n=20
// calc(m,n,add)//Call back is a function given as an argumnet 
// calc(m,n,mul)
// calc(m,n,checkEven)








// console.log("START")

// function show(){
//     console.log("HELLO")
// }

// setTimeout(show,5000)
// console.log("END")








// console.log("START")

// function show(){
//     console.log("HELLO")
// }

// setTimeout(show,0)
// console.log("END")












function helper(){
    //get old value
    const old_time=document.getElementById("stp-counter")
    old_value=old_time.innerText
    //convert it to number
    //add 1 to it
    const new_value=Number(old_value)+1
    //store new value
    old_time.innerText=new_value
    

}
function startStopwatch(){
    setInterval(helper,1000)
}