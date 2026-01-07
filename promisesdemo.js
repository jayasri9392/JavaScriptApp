//promises logic
const movierating = new Promise((reslove,reject) => {
    let rating = 3.5;
    if (rating > 4) {
        reslove("good movie");
    }
    else{
        reject("waste of our time");
    }
});
//call promises
movierating.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);
})