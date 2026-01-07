//loops in js
//for loop
for (let i = 1; i <=10;i++) {
    console.log(i);
}
//while
let j = 1
while (j <= 10) {
    console.log(j);
j++;
}
//do while
let k = 1;
do {
    console.log(k);
    k++;
} while (k <= 10);

//new loops in es6
//forin,for of
//these loops are used to retrive data fron itarables(arrays,strings)

let pnames = ["vivo","sumsung","lg","realme"];
for (let names of pnames){                    //retrive data from array
    console.log(names);
}


let pname = ["vivo", "sumsung", "lg", "realme"];
for (let names in pname) {                                  //retrive index from array
  console.log(names);
}


let pname1 = ["vivo", "sumsung", "lg", "realme"];
for (let names in pname1) {                      //array
  console.log(pname1[names]);
}


let eminfo ={
    eid : 1011,
    ename : "hii",        //object
    esal : 60000, 
}
for (let info in eminfo){
    console.log(eminfo[info]);
}

//how to retrive from string

let collagename = "vignan";
for (let str of collagename){
    console.log(str);
}
