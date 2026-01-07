//json = java script object notation
//api calling with asycawait
const postsinfo = async() => {
    try {
        const result = await fetch("https://jsonplaceholder.typicode.com/posts/1");
        const data = await result.json();
        console.log(data);
    } catch (error) {
        console.log("error");
    }
}
postsinfo();