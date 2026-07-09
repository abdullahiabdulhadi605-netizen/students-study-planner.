// ===========================
// SIGN UP
// ===========================

const signupForm = document.getElementById("signup-form");

if (signupForm) {

    signupForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const fullName = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const { data, error } = await supabaseClient.auth.signUp({

            email,
            password,

            options: {
                data: {
                    full_name: fullName
                }
            }

        });

        if (error) {
            alert(error.message);
            return;
        }

        alert("✅ Account created successfully!\n\nPlease check your email to verify your account.");

        signupForm.reset();

    });

}