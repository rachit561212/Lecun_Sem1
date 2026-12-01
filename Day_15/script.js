let seconds=0
function display(){
    const timeElement=document.getElementById("Line")
    timeElement.innerText=seconds
    seconds=seconds+1
}
function startStopwatch(){
    setInterval(display,1000)
}