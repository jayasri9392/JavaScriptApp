//arrays in js
//ways to create array

let pnames = ['realme','lg','samsung','vivo'];  //this type of syntax is called litaral syntax means simple way to create a values
let prices = new Array(2000,3000,5000,1000); //new =keyword,Array=class name we can create arrays like this also these type is called object syntax
//to get array values
for (const names of pnames) {
    console.log(names);
}
//using for each method
let names = pnames.forEach(      //these type is called callback.inside a function is called callback function
    (val) => {
        console.log(val);
    }
)

//to add elements
//push method
pnames.push("oneplus");
for (const names of pnames) {
  console.log(names);
}
//unshift
pnames.unshift("poco");
for (const names of pnames) {
  console.log(names);
}
//slice
pnames.splice(2,0,"oppo","moto");
for (const names of pnames) {
  console.log(names);
}

//for delect methods pop,slipe,delect,shift
pnames.pop();
for (const names of pnames) {
  console.log(names);
}
pnames.shift();
for (const names of pnames) {
  console.log(names);
}
pnames.splice(2,1);
for (const names of pnames) {
  console.log(names);
}

//delect
delete pnames[3];
for (const names of pnames) {
    console.log(names);
}


//to get portion of array(slice)
console.log(pnames.splice(2,4));
console.log(pnames.splice(-4-2));

//to search indexof,last indexof,find meathods
console.log(pnames.indexOf("realme"));

//sorting sort
console.log(pnames.sort());
console.log(pnames.reverse());

//array advance methods es6
//reduce
let sum = prices.reduce((total,value) =>{
    return total+value;
})
console.log(sum);

//map to reduce the values some
let offerprice = prices.map((val) => {
    return val-5000;
})
console.log(offerprice);

//to concat
let pnames1 = ['susu','manasa','honey'];
console.log(pnames.concat(pnames1));

//spread operator
let brands = [...pnames,...pnames1];
console.log(brands);