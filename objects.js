//objects in js
const movieinfo = {
    movivetittle : "akanda2",
    hero : "balaya",                    //in objects we have "key:value"
    director : "boyapati",
}
//how to get

console.log(movieinfo.director);
console.log(movieinfo["hero"]);  //[]inside this called accesser
//for in 
for (const info in movieinfo) {
    console.log(movieinfo[info]);
}
//advance methods
//objects.keys

Object.keys(movieinfo).forEach((key) => {
    console.log(key);
});
//objects.values

Object.values(movieinfo).forEach((values) => {
  console.log(values);
});
//objects.entries

Object.entries(movieinfo).forEach((enter) => {
    console.log(enter[0]+" "+enter[1]);
});

//by using the for of with object.entries

for (const [info,infoval] of Object.entries(movieinfo)) {
    console.log(info+" "+infoval);
}








//nested objects
const myObj = {
    name: "John",
    age: 30,
    cars: [
      {name:"Ford", models:["Fiesta", "Focus", "Mustang"]},
      {name:"BMW", models:["320", "X3", "X5"]},
      {name:"Fiat", models:["500", "Panda"]}
    ]
  }
  console.log(myObj.cars[0].models);

  //cart object
  const cartitems = {
    products :[
        {pid : 101,name: "drown",prices : 1000},
        {pid : 102,name : "AC",price : 30000}
    ],
    shipping_Address : {street : "vignan",pincode : 23443,address :"guntur"},
    userinfo : {uid : 12345,username : "hello"}
}
console.log(cartitems.userinfo.username);



