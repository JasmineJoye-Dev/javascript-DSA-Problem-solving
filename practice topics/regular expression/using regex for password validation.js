function passwordValidation() {
    let password = document.getElementById("password").value;
    let span = document.getElementById("span");
    let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (passwordRegex.test(password)) {
        alert("Your password is correct");
        return true;
    } else {
        span.innerText = "Invalid password";
        return false;
    }
}

