//multilines strings use backtick

let info = `Awards and Accolades. An ISO 9001:2015 Certified. NAAC ACCREDITED A+ GRADE. NBA ACCREDITED (B.Tech-CSE, IT ,ECE, EEE & MECH). Approved by AICTE · > · > · > · Why ...`;
console.log(info);

//string intropolation

let fname = "jaya";
let lname = "sri";
console.log(`${fname} ${lname}`);

//array destructing

let pnames = ["lg","realme","vivo"];
let [brand1,brand2,brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);

//object destructing

const movieinfo = {
    mname:"bahubali",
    director:"ragamoli",
    producer:"shobu",

}
let {mname,director,producer} = movieinfo;
console.log(mname);
console.log(director);
console.log(producer);