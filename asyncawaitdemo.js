//asyncawait logic
const  movierating = ()=> {
    return new Promise((reslove,reject) => {
    let rating = 4.5;
    if (rating >= 4.5) {
      console.log("good movie");  
    }
    else{
        console.log("waste of time");
    }
});
}
//how to call promise with asyncawait
const movieresult = async () => {
    try {
        const result = await movierating();
        console.log("result");
    } catch (error) {
        console.log("error");
    }

}
movieresult();