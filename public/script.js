const authForm = document.getElementById("auth-form");

authForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();

    const formData = new FormData(authForm);
    const data = Object.fromEntries(formData);

    try {
        const response = await fetch("/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (response.ok) {
            localStorage.setItem("@App:token", result.token);
            localStorage.setItem("@App:user", JSON.stringify(result.user));

            alert("Bem-vindo, " + result.user.name);

            window.location.href = "dashboard/";
        } else {
            const passwordErroSpan = document.getElementById("passwordErro")
            const passwordInput = document.getElementById("password")
            passwordErroSpan.style.display = "inline"
            passwordInput.style.borderColor = "#f73e3e"
        }
    } catch (erro) {
        console.log("Erro ao conectar com o servidor:", erro);
    }
});
