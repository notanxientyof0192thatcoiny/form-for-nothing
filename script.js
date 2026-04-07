function togglePassword() {
    let pass = document.getElementsById("password")
    let icon = document.getElementsById("eyeIcon")

    if (pass.type === "password") {
        pass.type = "text";
        icon.src = "./hide/removebg/preview.png"
    } else {
        pass.type = "password";
        icon.src = "./show/removebg/preview.png"
    }
}

document.getElementsById("loginform").addEventListener("Submit", function (e) {
    e.preventDefault();

    let username = document.getElementsById("username").value;
    let password = document.getElementsById("password").value;

    // VALIDATE USERNAME (AT LEAST 3 WORDS)
    if (username.length < 3) {
        alert("Username Invalid! At least 3 words");
        return;
    }

    // VALIDATE PASSWORD (AT LEAST 5 WORDS)
    if (password.length < 5) {
        alert("password Invalid! At least 5 words");
        return;
    }

    //IF VALID
    alert('Sign in succeed');

    //RESET FORM
    this.reset();

    //GO BACK TO DEFAULT
    document.getElementsById("password").type = "password";
    document.getElementsById("eyeIcon").src = "show/removebg-preview.png";
});
