const path = require("path");
const fs = require("fs/promises");
const User = require("./../models/User");

const dbPath = path.join(__dirname, "..", "database", "users.json");

class UserRepository {
    async #read() {
        const data = await fs.readFile(dbPath, "utf-8");
        return JSON.parse(data);
    }

    async #write(data) {
        await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
    }

    async findAll() {
        return await this.#read();
    }

    async findByEmail(email) {
        const users = await this.#read();

        return users.find((user) => user.email === email);
    }

    async create(user) {
        const users = await this.#read();
        users.push(user);

        await this.#write(users);
        return user;
    }

    async delete(userId) {
        const users = await this.#read();

        const updateUsers = users.filter((user) => user.id !== +userId);

        await this.#write(updateUsers);
        return { message: "Usuário removido com sucesso" };
    }

    async update(index, newData) {
        const users = await this.#read();

        if (!users[index]) {
            throw new Error(
                "Erro interno: Falha na integridade dos dados ao atualizar.",
            );
        }

        users[index] = {
            ...users[index],
            ...newData,
            id: users[index].id,
        };

        await this.#write(users);
        return users[index];
    }

    async findByToken(token) {
        const users = await this.#read();

        return users.find((user) => {
            user.passwordResetToken === token &&
                user.passwordResetExpires > Date.now();
        });
    }
}

module.exports = new UserRepository();
