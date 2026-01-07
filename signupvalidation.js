//validation logic

function validate() {
  // getting input values
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let cmpassword = document.getElementById("cmpassword").value;
  let mobile = document.getElementById("number").value;
  let email = document.getElementById("email").value;

  // regular expressions
  let small = /[a-z]/;
  let capital = /[A-Z]/;
  let mobileRegex = /^[0-9]{10}$/;

  // username check
  if (username == "") {
    alert("Please enter username");
    return false;
  }

  // password check
  if (password == "") {
    alert("Please enter password");
    return false;
  }

  if (password.length < 8 || password.length > 12) {
    alert("Password must be 8 to 12 characters");
    return false;
  }

  if (!small.test(password) || !capital.test(password)) {
    alert("Password must contain small and capital letters");
    return false;
  }

  if (password != cmpassword) {
    alert("Passwords do not match");
    return false;
  }

  // mobile check
  if (mobile == "") {
    alert("Please enter mobile number");
    return false;
  }

  if (!mobileRegex.test(mobile)) {
    alert("Mobile number must be 10 digits");
    return false;
  }

  // email check
  if (email == "") {
    alert("Please enter email");
    return false;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Invalid email format");
    return false;
  }

  alert("Registration Successful");
  return true;
}
