const userRepository = require("./../repositories/userRepository");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

class UserService {
    async create(userData) {
        const emailExists = await userRepository.findByEmail(userData.email);

        if (emailExists) {
            throw new Error("E-mail já cadastrado!");
        }

        const newUser = new User(
            userData.name,
            userData.email,
            userData.password,
            userData.role,
        );

        return await userRepository.create(newUser);
    }

    async update(id, newData) {
        const users = await userRepository.findAll();

        const index = users.findIndex((user) => user.id === +id);

        if (index === -1) {
            throw new Error("Usuário não encontrado");
        }

        if (newData.email && newData.email !== users[index].email) {
            const emailAlredyUsed = users.some(
                (user) => user.email === newData.email,
            );
            if (emailAlredyUsed) {
                throw new Error(
                    "Este e-mail já esta sendo ultilizado por outro usuario",
                );
            }
        }

        if (newData.name) {
            newData.name = User.validateName(newData.name);
        }
        if (newData.email) {
            newData.email = User.validateEmail(newData.email);
        }

        return await userRepository.update(index, newData);
    }

    async delete(id) {
        const users = await userRepository.findAll();

        const userFound = users.some((user) => user.id === +id);

        if (!userFound) {
            throw new Error("Usuário não encontrado");
        }

        return await userRepository.delete(id);
    }

    async findAll() {
        return await userRepository.findAll();
    }

    async findByEmail(email) {
        const user = await userRepository.findByEmail(email);

        if (!user) {
            throw new Error("Usuário não encontrado!");
        }

        return user;
    }

    async authenticate(email, password) {
        const user = await userRepository.findByEmail(email);

        if (!user || user.password !== password) {
            throw new Error("E-mail ou senha inválidos");
        }

        const token = jwt.sign(
            { id: user.id, email: user.email },
            process.env.CHAVE_JWT,
            { expiresIn: "1d" },
        );

        const { password: _, ...userWithoutPassword } = user;

        return { user: userWithoutPassword, token };
    }

    async resetPassword(email, name, newPassword) {
        const user = await userRepository.findByEmail(email);

        if (!user || user.name !== name) {
            throw new Error("Usuario inválido");
        }

        return await this.update(user.id, { password: newPassword });
    }
}

module.exports = new UserService();
