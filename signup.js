/* ==========================================
   STUDENTS STUDY PLANNER
   SIGNUP WITH SUPABASE
========================================== */

const signupForm = document.getElementById("signupForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

signupForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    if(password.value !== confirmPassword.value){

        alert("Passwords do not match.");

        return;

    }

    if(password.value.length < 6){

        alert("Password must be at least 6 characters.");

        return;

    }

    const button = signupForm.querySelector("button");

    const originalText = button.innerHTML;

    button.disabled = true;

    button.innerHTML = "Creating Account...";

    try{

        const { data, error } = await supabase.auth.signUp({

            email: email.value.trim(),

            password: password.value,

            options:{
                data:{
                    full_name: fullName.value.trim(),
                    phone: phone.value.trim()
                }
            }

        });

        if(error){

            throw error;

        }

        alert("Account created successfully! Please check your email to verify your account.");

        window.location.href = "login.html";

    }catch(error){

        alert(error.message);

    }finally{

        button.disabled = false;

        button.innerHTML = originalText;

    }

});