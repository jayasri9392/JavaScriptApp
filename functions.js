//functions in js
function showMessage() {
    console.log("hi");
    
}
showMessage();

//functions with parameters

function Sum(a,b) {       //parameters
    console.log(a+b);
    
}
Sum(10,20);              //arguments

//return a value from function

function value(a,b) {
    return(a*b);
    
}
let x = value(20,30);
console.log(x);

//es6 new functions, arroe function

const ArrowDemo = () => {                                // => called as fatarrow
    console.log("arrow function demo");
}
ArrowDemo();

//with parameters

const addNumbers = (a,b) => {
    console.log(a + b);
}
addNumbers(1,2);

//in a simple way

const addNumbers1 = (a,b) => a+b;
let res = addNumbers1(10,2);
console.log(res);

//with return

const mul = (a,b) => a*b;
let res1 = mul(1,4)
console.log(res1);

//without return
const mul1 = (a, b) => a * b;
console.log(mul1(1, 4));


//rest perameter

const numbers = (a,b,...c) => {
    console.log(a);
    console.log(b);
    console.log(...c);
}
numbers(1,2,3,4,5,6);

//defualt peremeters

const sum = (a=1,b) => {
    console.log(a+b);          //starting default is not possible but possible in the place of b because it will work
}
sum(40);

const sum1 = (a , b) => {
  console.log(a + b); 
};
sum1(1,40);





