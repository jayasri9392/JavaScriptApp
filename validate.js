//validation logic
function validate() {
    //request data garthring logic
    let user_name = document.getElementById("username").value;
    let pass_word = document.getElementById("password").value;
    let regex = /[a-z][A-Z]/    //regular expression
    //validation logic
    if (user_name == "") {
        alert("please enter user name");
        return false;
    }
    if (pass_word == "") {
        alert("please enter password");
        return false;
    }
    if (pass_word.length < 8 && pass_word.length >12) {
        alert("password shoud be minimum 8 characteries and maximum 12");
        return false;
    }
    if (!regex.test(pass_word)) {
        alert("password should be combitaion of samll and capital letters");
        return false;
    }
    return true;
}