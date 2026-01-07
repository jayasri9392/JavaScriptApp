//datatypes in javascript (single line comments)
var empid = 1001;
console.log(typeof(empid));//number
var emobilenumber = 9555356564;
console.log(typeof(emobilenumber));
var esalary = 45000.99;
console.log(typeof(esalary));
var ename = "mahesh";
console.log(typeof(ename));
var contemp =true;
console.log(typeof(contemp));
var pf;
console.log(typeof(pf));
var esi=null;
console.log(typeof(esi));
var dese=["developer","hr","manager"];
console.log(typeof(dese));
var cinfo ={
    cid:2001,
    cname:"jaya1",
    cadd:"guntur",

}
//advanced datatypes(es6)
var tcsturnover=BigInt(1234566789098765443);
console.log(typeof(tcsturnover));
var pname=Symbol("sumsumg");
console.log(typeof(pname));
var prod1=Symbol("sumsumg");
console.log(pname==prod1);