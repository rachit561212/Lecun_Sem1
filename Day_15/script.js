let seconds=0
let id=null
function display(){
    const timeElement=document.getElementById("Line")
    timeElement.innerText=seconds
    seconds=seconds+1
}
function startStopwatch(){
    setInterval(display,1000)
    document.querySelector("button").disabled=true
    document.querySelectorAll("button")[1].disabled=false
}
function stopStopWatch(){
    clearInterval(id)
}