// ==============================
// PASSWORD SHOW / HIDE
// ==============================
import {
    auth,
    db,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    collection,
    addDoc
} from "./firebase.js";
const toggle = document.getElementById("togglePassword");
const password = document.getElementById("password");

toggle.addEventListener("click", () => {

    if (password.type === "password") {

        password.type = "text";
        toggle.classList.replace("fa-eye", "fa-eye-slash");

    } else {

        password.type = "password";
        toggle.classList.replace("fa-eye-slash", "fa-eye");

    }

});

// ==============================
// LOGIN VALIDATION
// ==============================

document.getElementById("loginForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail");
    const pass = document.getElementById("password");

    const emailError = document.getElementById("loginEmailError");
    const passError = document.getElementById("loginPasswordError");

    emailError.innerHTML = "";
    passError.innerHTML = "";

    email.classList.remove("input-error", "input-success");
    pass.classList.remove("input-error", "input-success");
const emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail\.com|svecw\.edu\.in)$/;

    const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    let valid = true;

    // Email Validation

    
    if (email.value.trim() === "") {

        emailError.innerHTML = "Email is required.";
        email.classList.add("input-error");
        valid = false;

    }

    else if (!emailPattern.test(email.value.trim())) {

        emailError.innerHTML = "Enter a valid Gmail address.";
        email.classList.add("input-error");
        valid = false;

    }

    else {

        email.classList.add("input-success");

    }

    // Password Validation

    if (pass.value.trim() === "") {

        passError.innerHTML = "Password is required.";
        pass.classList.add("input-error");
        valid = false;

    }

    else if (!passwordPattern.test(pass.value.trim())) {

        passError.innerHTML =
        "Password must contain uppercase, lowercase, number and special character.";

        pass.classList.add("input-error");
        valid = false;

    }

    else {

        pass.classList.add("input-success");

    }

   if (valid) {

    signInWithEmailAndPassword(
        auth,
        email.value.trim(),
        pass.value.trim()
    )
    .then((userCredential) => {

        alert("Coordinator Login Successful!");

        window.location.href = "coordinator_dashboard.html";

    })
    .catch((error) => {

        alert("Login Failed\n\n" + error.message);

    });

}

});

// ==============================
// SHOW SIGNUP FORM
// ==============================

const signupLink = document.getElementById("showSignup");
const signupSection = document.getElementById("signupSection");
const loginForm = document.getElementById("loginForm");

signupLink.addEventListener("click", function (e) {

    e.preventDefault();

    loginForm.style.display = "none";

    document.querySelector(".forgot").style.display = "none";

    document.querySelector(".signup").style.display = "none";

    signupSection.style.display = "block";

});

// ==============================
// SIGNUP VALIDATION
// ==============================

document.getElementById("signupForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("signupName");
    const email = document.getElementById("signupEmail");
    const pass = document.getElementById("signupPassword");
    const club = document.getElementById("club");

    const nameError = document.getElementById("signupNameError");
    const emailError = document.getElementById("signupEmailError");
    const passError = document.getElementById("signupPasswordError");
    const clubError = document.getElementById("clubError");

    nameError.innerHTML = "";
    emailError.innerHTML = "";
    passError.innerHTML = "";
    clubError.innerHTML = "";

    name.classList.remove("input-error", "input-success");
    email.classList.remove("input-error", "input-success");
    pass.classList.remove("input-error", "input-success");
    club.classList.remove("input-error", "input-success");

const emailPattern = /^[a-zA-Z0-9._%+-]+@(gmail\.com|svecw\.edu\.in)$/;

    const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    let valid = true;

    // Name

    if (name.value.trim() === "") {

        nameError.innerHTML = "Name is required.";
        name.classList.add("input-error");
        valid = false;

    }

    else {

        name.classList.add("input-success");

    }

    // Email

    if (email.value.trim() === "") {

        emailError.innerHTML = "Email is required.";
        email.classList.add("input-error");
        valid = false;

    }

    else if (!emailPattern.test(email.value.trim())) {

        emailError.innerHTML = "Enter a valid Gmail address.";
        email.classList.add("input-error");
        valid = false;

    }

    else {

        email.classList.add("input-success");

    }

    // Password

    if (pass.value.trim() === "") {

        passError.innerHTML = "Password is required.";
        pass.classList.add("input-error");
        valid = false;

    }

    else if (!passwordPattern.test(pass.value.trim())) {

        passError.innerHTML =
        "Password must contain uppercase, lowercase, number and special character.";

        pass.classList.add("input-error");
        valid = false;

    }

    else {

        pass.classList.add("input-success");

    }

    // Club

    if (club.value === "") {

        clubError.innerHTML = "Please select a club.";
        club.classList.add("input-error");
        valid = false;

    }

    else {

        club.classList.add("input-success");

    }

    if (valid) {

    createUserWithEmailAndPassword(
        auth,
        email.value.trim(),
        pass.value.trim()
    )

    .then(async (userCredential) => {

        await addDoc(collection(db, "coordinators"), {

            name: name.value.trim(),
            email: email.value.trim(),
            club: club.value,
            role: "Coordinator"

        });

        alert("Registration Successful!");

        signupSection.style.display = "none";
        loginForm.style.display = "block";

        document.querySelector(".forgot").style.display = "block";
        document.querySelector(".signup").style.display = "block";

        document.getElementById("signupForm").reset();

    })

    .catch((error) => {

        alert(error.message);

    });

}

});