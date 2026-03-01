async function register() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const role = document.getElementById("role").value;

    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    emailError.innerText = "";
    passwordError.innerText = "";

    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!gmailRegex.test(email)) {
        emailError.innerText = "Enter valid Gmail address";
        return;
    }

    const strongPass = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!strongPass.test(password)) {
        passwordError.innerText = "8+ chars, 1 uppercase, 1 number, 1 special char";
        return;
    }

    try {
        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password, role })
        });
        const data = await res.json();

        if (data.success) {
            alert("Registration Successful! Please Login.");
            window.location.reload();
        } else {
            emailError.innerText = data.message || "Registration failed";
        }
    } catch (error) {
        alert("Server Error.");
    }
}

async function login() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (!email || !password) return alert("Enter email and password");

    try {
        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (data.success) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);
            alert("Login Successful!");

            if (data.role === "admin") {
                window.location.href = "admin.html";
            } else {
                window.location.href = "dashboard.html";
            }
        } else {
            alert(data.message || "Invalid credentials");
        }
    } catch (error) {
        alert("Server Error.");
    }
}

document.getElementById("registerForm")?.addEventListener("submit", e => { e.preventDefault(); register(); });
document.getElementById("loginForm")?.addEventListener("submit", e => { e.preventDefault(); login(); });