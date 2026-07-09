/* ===================================
   LOGIN V2
   Students Study Planner
=================================== */

const loginForm = document.querySelector(".login-form");
const email = document.querySelector('input[type="email"]');
const password = document.querySelector('input[type="password"]');

/* ==========================
   SHOW / HIDE PASSWORD
========================== */

const passwordGroup = password.parentElement;

const eye = document.createElement("i");

eye.className = "fa-solid fa-eye";

eye.style.position = "absolute";
eye.style.right = "18px";
eye.style.top = "50%";
eye.style.transform = "translateY(-50%)";
eye.style.cursor = "pointer";
eye.style.color = "#64748b";

passwordGroup.style.position = "relative";

passwordGroup.appendChild(eye);

eye.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";

        eye.className = "fa-solid fa-eye-slash";

    }else{

        password.type = "password";

        eye.className = "fa-solid fa-eye";

    }

});

/* ==========================
   INPUT EFFECT
========================== */

document.querySelectorAll(".input-group input").forEach(input=>{

    input.addEventListener("focus",()=>{

        input.parentElement.style.transform="translateY(-2px)";

    });

    input.addEventListener("blur",()=>{

        input.parentElement.style.transform="translateY(0)";

    });

});

/* ==========================
   LOGIN VALIDATION
========================== */

loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    const emailValue = email.value.trim();

    const passwordValue = password.value.trim();

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(emailValue===""){

        alert("Please enter your email address.");

        email.focus();

        return;

    }

    if(!emailPattern.test(emailValue)){

        alert("Please enter a valid email address.");

        email.focus();

        return;

    }

    if(passwordValue.length<6){

        alert("Password must be at least 6 characters.");

        password.focus();

        return;

    }

    const button=this.querySelector("button");

    const oldText=button.innerHTML;

    button.disabled=true;

    button.innerHTML=`
    <i class="fa-solid fa-spinner fa-spin"></i>
    Signing In...
    `;

    const remember=document.querySelector(
    'input[type="checkbox"]'
    );

    if(remember.checked){

        localStorage.setItem(
        "studentEmail",
        emailValue
        );

    }else{

        localStorage.removeItem(
        "studentEmail"
        );

    }

    setTimeout(()=>{

        window.location.href="../dashboard/index.html";

    },1800);

});

/* ==========================
   REMEMBER EMAIL
========================== */

const savedEmail=

localStorage.getItem("studentEmail");

if(savedEmail){

    email.value=savedEmail;

    document.querySelector(
    'input[type="checkbox"]'
    ).checked=true;

}