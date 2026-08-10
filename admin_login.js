// ================= SHOW LOGIN =================
import {
    auth,
    signInWithEmailAndPassword
} from "./firebase.js";
function showLogin() {
    document.getElementById("home").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("registerBox").style.display = "none";
}

// ================= SHOW REGISTER =================

function showRegister() {
    document.getElementById("home").style.display = "none";
    document.getElementById("registerBox").style.display = "block";
    document.getElementById("loginBox").style.display = "none";
}

// ================= GO HOME =================

function goHome() {
    document.getElementById("home").style.display = "block";
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("registerBox").style.display = "none";
}

// ================= LOGIN =================

function login() {

    const email = document.getElementById("loginEmail");
    const password = document.getElementById("loginPassword");

    const emailError = document.getElementById("loginEmailError");
    const passwordError = document.getElementById("loginPasswordError");

    emailError.innerHTML = "";
    passwordError.innerHTML = "";

    email.classList.remove("input-error","input-success");
    password.classList.remove("input-error","input-success");

const emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail\.com|svecw\.edu\.in)$/;

    const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    let valid = true;

    // Email Validation

    if(email.value.trim() === ""){

        emailError.innerHTML = "Email is required.";
        email.classList.add("input-error");
        valid = false;

    }

    else if(!emailPattern.test(email.value.trim())){

        emailError.innerHTML = "Enter a valid Gmail address.";
        email.classList.add("input-error");
        valid = false;

    }

    else{

        email.classList.add("input-success");

    }

    // Password Validation

    if(password.value.trim() === ""){

        passwordError.innerHTML = "Password is required.";
        password.classList.add("input-error");
        valid = false;

    }

    else if(!passwordPattern.test(password.value.trim())){

        passwordError.innerHTML =
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character.";

        password.classList.add("input-error");
        valid = false;

    }

    else{

        password.classList.add("input-success");

    }

    if(valid){

    signInWithEmailAndPassword(
        auth,
        email.value.trim(),
        password.value.trim()
    )

    .then((userCredential)=>{

        alert("Admin Login Successful!");

        window.location.href = "admin_dashboard.html";

    })

    .catch((error)=>{

        alert("Login Failed\n\n" + error.message);

    });

}

}

// ================= REGISTER =================

function register() {

    const email = document.getElementById("regEmail");
    const phone = document.getElementById("phone");
    const password = document.getElementById("regPassword");

    const emailError = document.getElementById("regEmailError");
    const phoneError = document.getElementById("phoneError");
    const passwordError = document.getElementById("regPasswordError");

    emailError.innerHTML = "";
    phoneError.innerHTML = "";
    passwordError.innerHTML = "";

    email.classList.remove("input-error","input-success");
    phone.classList.remove("input-error","input-success");
    password.classList.remove("input-error","input-success");

const emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail\.com|svecw\.edu\.in)$/;
    const phonePattern = /^[6-9]\d{9}$/;

    const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    let valid = true;

    // Email

    if(email.value.trim() === ""){

        emailError.innerHTML = "Email is required.";
        email.classList.add("input-error");
        valid = false;

    }

    else if(!emailPattern.test(email.value.trim())){

        emailError.innerHTML = "Enter a valid Gmail address.";
        email.classList.add("input-error");
        valid = false;

    }

    else{

        email.classList.add("input-success");

    }

    // Phone

    if(phone.value.trim() === ""){

        phoneError.innerHTML = "Phone number is required.";
        phone.classList.add("input-error");
        valid = false;

    }

    else if(!phonePattern.test(phone.value.trim())){

        phoneError.innerHTML = "Enter a valid 10-digit phone number.";
        phone.classList.add("input-error");
        valid = false;

    }

    else{

        phone.classList.add("input-success");

    }

    // Password

    if(password.value.trim() === ""){

        passwordError.innerHTML = "Password is required.";
        password.classList.add("input-error");
        valid = false;

    }

    else if(!passwordPattern.test(password.value.trim())){

        passwordError.innerHTML =
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character.";

        password.classList.add("input-error");
        valid = false;

    }

    else{

        password.classList.add("input-success");

    }

    if(valid){

        alert("Registration Successful!");
        goHome();

    }

}

// ================= INITIAL LOAD =================

window.onload = function () {

    document.getElementById("loginBox").style.display = "none";
    document.getElementById("registerBox").style.display = "none";

};
window.showLogin = showLogin;
window.showRegister = showRegister;
window.goHome = goHome;
window.login = login;
window.register = register;