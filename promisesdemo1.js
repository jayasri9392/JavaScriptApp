const bubblegame = new Promise((reslove,reject) => {
    let score  = Math.floor(Math.random() * 10);
    if (score >= 5) {
        reslove("good score");
    }
    else{
        reject("not bad");
    }
});
bubblegame.then((result) => {
    console.log(result);
}).catch((result) => {
    console.log(result);
})