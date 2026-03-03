const resetPasswordform = document.getElementById("reset-password-form");

resetPasswordform.addEventListener("submit", async (ev) => {
    ev.preventDefault();

    const formData = new FormData(resetPasswordform);
    const data = Object.fromEntries(formData);

    if (data.password !== data.confirmPassword) {
        document.getElementById("passwordErro").style.display = "block"
        document.getElementById("password").style.borderColor = "#f73e3e"
        document.getElementById("confirmPassword").style.borderColor = "#f73e3e"
        return;
    }

    const userToUpdate = {
        email: data.email,
        name: data.name,
        newPassword: data.password,
    };

    try {
        const updateUser = await fetch(`/users/reset-password`, {
            method: "PATCH",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify(userToUpdate),
        });

        if (updateUser.ok) {
            alert("Senha alterada com sucesso!");
            window.location.href = "../index.html";
        } else {
            const result = await updateUser.json();
            alert("ERRO : " + (result.erro || "erro ao atualizar senha"));
        }
    } catch (erro) {
        console.log("Erro: " + erro.message);
    }
});
