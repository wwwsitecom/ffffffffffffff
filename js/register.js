// ==========================================
// PRIMEFX REGISTER PAGE
// ==========================================

// Firebase
import { auth, db } from "../firebase/firebase.js";

import {
    createUserWithEmailAndPassword,
    sendEmailVerification
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";

import {
    doc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

console.log("✅ register.js loaded");


// ==========================================
// ELEMENTS
// ==========================================

const registerForm = document.getElementById("registerForm");

const fullName = document.getElementById("fullName");
const username = document.getElementById("username");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const country = document.getElementById("country");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");

const message = document.getElementById("message");

const registerBtn = document.querySelector(".register-btn");
const btnText = document.querySelector(".btn-text");

const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");


// ==========================================
// MESSAGE
// ==========================================

function showMessage(text, type){

    message.className = "message";

    message.classList.add(type);

    message.textContent = text;

}

function clearMessage(){

    message.className = "message";

    message.textContent = "";

}


// ==========================================
// LOADING BUTTON
// ==========================================

function startLoading(){

    registerBtn.classList.add("loading");

    registerBtn.disabled = true;

}

function stopLoading(){

    registerBtn.classList.remove("loading");

    registerBtn.disabled = false;

}


// ==========================================
// PASSWORD VISIBILITY
// ==========================================

document.querySelectorAll(".toggle-password").forEach(button=>{

    button.addEventListener("click",()=>{

        const input=document.getElementById(
            button.dataset.target
        );

        const icon=button.querySelector("i");

        if(input.type==="password"){

            input.type="text";

            icon.classList.replace(
                "fa-eye",
                "fa-eye-slash"
            );

        }else{

            input.type="password";

            icon.classList.replace(
                "fa-eye-slash",
                "fa-eye"
            );

        }

    });

});


// ==========================================
// VALIDATION
// ==========================================

function validateForm(){

    clearMessage();

    if(

        fullName.value.trim()==="" ||

        username.value.trim()==="" ||

        email.value.trim()==="" ||

        phone.value.trim()==="" ||

        country.value==="" ||

        password.value==="" ||

        confirmPassword.value===""

    ){

        showMessage(
            "Please complete all required fields.",
            "error"
        );

        return false;

    }

    if(password.value.length<8){

        showMessage(
            "Password must be at least 8 characters.",
            "error"
        );

        return false;

    }

    if(password.value!==confirmPassword.value){

        showMessage(
            "Passwords do not match.",
            "error"
        );

        return false;

    }

    if(!terms.checked){

        showMessage(
            "You must accept the Terms & Conditions.",
            "error"
        );

        return false;

    }

    return true;

}
// ==========================================
// REGISTER USER
// ==========================================

registerForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    console.log("Registration form submitted...");

    if (!validateForm()) {

        return;

    }

    startLoading();

    try {

        // Create Authentication Account

        const userCredential = await createUserWithEmailAndPassword(

            auth,

            email.value.trim().toLowerCase(),

            password.value

        );

        const user = userCredential.user;

        console.log("Authentication account created.");



        // Send Email Verification

        await sendEmailVerification(user);

        console.log("Verification email sent.");



        // Create Firestore User Profile

        await setDoc(doc(db, "users", user.uid), {

            uid: user.uid,

            fullName: fullName.value.trim(),

            username: username.value.trim(),

            email: email.value.trim().toLowerCase(),

            phone: phone.value.trim(),

            country: country.value,

            role: "user",

            accountStatus: "pending",

            emailVerified: false,

            balance: 0,

            profit: 0,

            totalDeposit: 0,

            totalWithdrawal: 0,

            bonus: 0,

            activePlan: "",

            profileImage: "",

            referralCode: user.uid.substring(0, 8).toUpperCase(),

            referredBy: "",

            createdAt: serverTimestamp(),

            lastLogin: null

        });

        console.log("Firestore profile created.");



        // Save Email For Verification Page

        sessionStorage.setItem(

            "verificationEmail",

            user.email

        );



        showMessage(

            "Account created successfully! Redirecting...",

            "success"

        );



        setTimeout(() => {

            window.location.href = "verification.html";

        }, 1800);

    }

    catch (error) {

        console.error(error);

        let errorMessage = "Registration failed.";



        switch (error.code) {

            case "auth/email-already-in-use":

                errorMessage =

                    "This email address is already registered.";

                break;



            case "auth/invalid-email":

                errorMessage =

                    "Please enter a valid email address.";

                break;



            case "auth/weak-password":

                errorMessage =

                    "Password must contain at least 6 characters.";

                break;



            case "auth/network-request-failed":

                errorMessage =

                    "Network error. Please check your internet connection.";

                break;



            case "permission-denied":

                errorMessage =

                    "Firestore permission denied. Check your Firestore Rules.";

                break;



            default:

                errorMessage = error.message;

        }



        showMessage(errorMessage, "error");

    }

    finally {

        stopLoading();

    }

});
// ==========================================
// PASSWORD STRENGTH INDICATOR
// ==========================================

password.addEventListener("input", () => {

    const value = password.value;

    let strength = 0;

    if (value.length >= 8) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[a-z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^A-Za-z0-9]/.test(value)) strength++;

    let width = 0;
    let color = "#ff4d4f";
    let text = "Weak";

    switch (strength) {

        case 0:
        case 1:
            width = 20;
            color = "#ff4d4f";
            text = "Weak";
            break;

        case 2:
            width = 40;
            color = "#ff9800";
            text = "Fair";
            break;

        case 3:
            width = 60;
            color = "#ffd600";
            text = "Good";
            break;

        case 4:
            width = 80;
            color = "#64dd17";
            text = "Strong";
            break;

        case 5:
            width = 100;
            color = "#00d084";
            text = "Very Strong";
            break;

    }

    strengthFill.style.width = width + "%";
    strengthFill.style.background = color;
    strengthText.textContent = "Password Strength: " + text;

});


// ==========================================
// CONFIRM PASSWORD
// ==========================================

confirmPassword.addEventListener("input", () => {

    if (confirmPassword.value === "") {

        confirmPassword.style.borderColor = "";

        return;

    }

    if (password.value === confirmPassword.value) {

        confirmPassword.style.borderColor = "#00d084";

    } else {

        confirmPassword.style.borderColor = "#ff4d4f";

    }

});


// ==========================================
// CLEAR MESSAGE WHEN USER TYPES
// ==========================================

[
    fullName,
    username,
    email,
    phone,
    country,
    password,
    confirmPassword
].forEach(field => {

    field.addEventListener("input", clearMessage);

});


// ==========================================
// PAGE ANIMATION
// ==========================================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    requestAnimationFrame(() => {

        document.body.style.transition = "opacity .4s ease";

        document.body.style.opacity = "1";

    });

});


// ==========================================
// DEBUG LOG
// ==========================================

console.log("PrimeFX Register Ready");
console.log("Firebase Authentication Ready");
console.log("Firestore Ready");
