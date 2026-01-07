//event logic
function sample() {
    alert("hi");
}
let btnvalue = document.getElementById("demo");
btnvalue.addEventListener("click",sample);

function samp() {
    alert("hello");
}
let btn = document.getElementById("dem");
btn.addEventListener("click",samp);

let h2value = document.getElementById("h2")
const mousehover = () => {
    h2value.style.color = "red";
}

const mouseout = () => {
    h2value.style.color = "blue";
}
h2value.addEventListener("mouseover",mousehover);
h2value.addEventListener("mouseout",mouseout);

let inputvalue = document.getElementById("name");
let pid = document.getElementById("para");
const input  = () => {
    let uservalue = inputvalue.value;
    pvalue.textContant = uservalue; 
}
pvalue.addEventListener("input",inputvalue);