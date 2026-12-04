// let val1=0
// let val2 =0
// let c="+"
// function handleInput1(e){
//     val1=Number(e.target.value)
// }
// function handleInput2(e){
//     val2=Number(e.target.value)
// }
// function handleChange(e){
//     c=e.target.value
// }
// function handleResult(){
//     if(c=="+"){
//         document.getElementById("ans").innerText=val1+val2
//     }
//     else if(c=="-"){
//         document.getElementById("ans").innerText=val1-val2
//     }
//     else if(c=="*"){
//         document.getElementById("ans").innerText=val1*val2
//     }
//     else if(c=="/"){
//         document.getElementById("ans").innerText=val1/val2
//     }
//     else if(c=="%"){
//         document.getElementById("ans").innerText=val1%val2
//     }
// }
function handleColor(e){
    r=e.target.value
    document.body.style.background = r
}