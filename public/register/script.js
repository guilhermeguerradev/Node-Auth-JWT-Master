const registerForm = document.getElementById("register-form");

registerForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();

    const formData = new FormData(registerForm);
    const data = Object.fromEntries(formData);

    if (data.password !== data.confirmPassword) {
        document.getElementById("passwordErro").style.display = "block"
        document.getElementById("password").style.borderColor = "#f73e3e"
        document.getElementById("confirmPassword").style.borderColor = "#f73e3e"
        return;
    }

    const { confirmPassword: _, ...dataUserRegister } = data;

    try {
        const response = await fetch("/users/create", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify(dataUserRegister),
        });

        if (response.ok) {
            alert("Usuário criado com sucesso!");
            window.location.href = "../index.html";
        } else {
            
            const result = await response.json();
            alert("Erro: " + (result.erro || "Falha ao criar usuário"));
        }
    } catch (erro) {
        console.log("Erro ao conectar no servidor : " + erro);
    }
});
