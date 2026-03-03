document.addEventListener("DOMContentLoaded", async () => {
    const token = localStorage.getItem("@App:token");
    const userJson = localStorage.getItem("@App:user");

    // OLHAR DEPOIS
    if (!token || !userJson) {
        window.location.href = "../index.html"
    }

    const currentUser = JSON.parse(userJson);

    document.getElementById("user-name").textContent = currentUser.name;

    if (currentUser.role === "admin") {
        await renderAdminView(token);
    } else {
        await renderStandardView(currentUser);
    }
});

async function renderAdminView(token) {
    const mainContent = document.getElementById("main-content");
    document.getElementById("view-title").textContent = "Painel Administrativo";

    try {
        const response = await fetch("/users", {
            headers: { Authorization: `Bearer ${token}` },
        });
        const users = await response.json();

        mainContent.innerHTML = `
            <table class="user-table">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>E-mail</th>
                        <th>Cargo</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    ${users
                        .map(
                            (user) => `
                        <tr>
                            <td><strong>${user.name}</strong></td>
                            <td>${user.email}</td>
                            <td><span class="role-badge">${user.role}</span></td>
                            <td>
                                <button class="btn btn-info" onclick="abrirEdicao('${user.id}', '${user.name}', '${user.email}' , '${user.role}')">Editar</button>
                                <button class="btn btn-danger" onclick="deletarUsuario('${user.id}')">Excluir</button>
                            </td>
                        </tr>
                    `,
                        )
                        .join("")}
                </tbody>
            </table>
        `;
    } catch (erro) {
        mainContent.innerHTML = "<p>Erro ao carregar lsita. </p>";
    }
}

async function renderStandardView(user) {
    const mainContent = document.getElementById("main-content");

    // OLHAR DEPOIS
    document.getElementById("view-title").textContent = "Painel Pessoal";

    mainContent.innerHTML = mainContent.innerHTML = `
        <div class="profile-card">
            <p><strong>Nome:</strong> ${user.name}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Seu Cargo:</strong> <span class="role-badge">${user.role}</span></p>
            <div style="margin-top: 20px; display: flex; gap: 10px;">
                <button class="btn btn-info" onclick="abrirEdicao('${user.id}', '${user.name}', '${user.email}')">Editar</button>
                <button class="btn btn-danger" onclick="deletarUsuario('${user.id}')">Excluir Minha Conta</button>
            </div>
        </div>
    `;
}

async function abrirEdicao(userId, userName, userEmail, userRole) {
    const newName = prompt("Novo nome:" + userName);
    const newEmail = prompt("Novo Email:" + userEmail);
    const newPassword = prompt(
        "Nova Senha (deixe em branco para manter a atual):",
    );

    const currentUser = JSON.parse(localStorage.getItem("@App:user"));

    let newRole = null;

    if (currentUser.role === "admin") {
        const resposta = prompt("Novo Cargo (admin ou standard):", userRole);

        if (resposta.toLowerCase() === "admin") {
            newRole = "admin";
        } else if (resposta.toLowerCase() === "standard") {
            newRole = "standard";
        }
    }

    const dataToUpdate = {};
    if (newName) dataToUpdate.name = newName;
    if (newEmail) dataToUpdate.email = newEmail;
    if (newPassword) dataToUpdate.password = newPassword;
    if (newRole) dataToUpdate.role = newRole;

    if (newName || newEmail || newPassword || newRole) {
        const token = localStorage.getItem("@App:token");

        try {
            const response = await fetch(`/users/update/${userId}`, {
                method: "PUT",
                headers: {
                    "Content-type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(dataToUpdate),
            });

            if (response.ok) {
                alert("Dados Atualizados");

                if (+userId === currentUser.id) {
                    if (dataToUpdate.name) currentUser.name = dataToUpdate.name;
                    if (dataToUpdate.email)
                        currentUser.email = dataToUpdate.email;
                    if (dataToUpdate.role) currentUser.role = dataToUpdate.role;

                    localStorage.setItem(
                        "@App:user",
                        JSON.stringify(currentUser),
                    );
                }

                location.reload();
            } else {
                const result = await response.json();
                alert("Erro" + result.erro);
            }
        } catch (erro) {
            alert("Erro ao conectar com o servidor ");
        }
    }
}

async function deletarUsuario(userId) {
    const confirmacao = confirm(
        "Tem certeza que deseja excluir este usuário ?",
    );

    if (!confirmacao) return;

    const token = localStorage.getItem("@App:token");
    const currentUser = JSON.parse(localStorage.getItem("@App:user"));
    try {
        const response = await fetch(`/users/${userId}`, {
            method: "DELETE",
            headers: {
                "Content-type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.ok) {
            alert("Usuário Deletado com sucesso");
            if (+userId === currentUser.id) {
                alert("Sua conta foi excluída. Saindo do sistema... ");
                window.location.href = "../index.html";
            } else {
                location.reload();
            }
        } else {
            const result = await response.json();
            alert("Erro ao excluiir: " + (result.erro || "Acesso negado"));
        }
    } catch (erro) {
        console.log("Erro ao conectar com o servidor");
    }
}

function logout() {
    localStorage.clear();
    alert("Realizando Logout");
    window.location.href = "../index.html";
}
