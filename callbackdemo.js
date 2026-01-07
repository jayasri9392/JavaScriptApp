//this total is called syncranization because all are in printing in the sequences way
console.log("hi");
let prices = [20000,40000,30000,50000];
const newprices = prices.filter((val) => {
    return val > 20000;
});
console.log(newprices);
console.log("hello");