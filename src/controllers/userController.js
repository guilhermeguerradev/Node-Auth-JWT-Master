const userService = require("../services/userService");

class UserController {
    async findAll(req, res) {
        try {
            const users = await userService.findAll();
            res.status(200).json(users);
        } catch (erro) {
            return res
                .status(500)
                .json({ error: "Erro interno ao buscar usuários." });
        }
    }

    async findByEmail(req, res) {
        try {
            const { email } = req.params;
            const user = await userService.findByEmail(email);
            res.status(200).json(user);
        } catch (erro) {
            return res.status(400).json({ erro: erro.message });
        }
    }

    async create(req, res) {
        try {
            const newUser = await userService.create(req.body);
            res.status(201).json(newUser);
        } catch (erro) {
            return res.status(400).json({ erro: erro.message });
        }
    }

    async update(req, res) {
        try {
            const { id } = req.params;
            const updateUser = await userService.update(id, req.body);
            res.status(200).json(updateUser);
        } catch (erro) {
            return res.status(400).json({ erro: erro.message });
        }
    }

    async delete(req, res) {
        try {
            const { id } = req.params;
            const result = await userService.delete(id);
            res.status(200).json(result);
        } catch (erro) {
            return res.status(404).json({ erro: erro.message });
        }
    }

    async login(req, res) {
        try {
            const { email, password } = req.body;
            const result = await userService.authenticate(email, password);
            res.status(200).json(result);
        } catch (erro) {
            return res.status(401).json({ erro: erro.message });
        }
    }

    async resetPassword(req, res) {
        try {
            const { email, name, newPassword } = req.body;
            const result = await userService.resetPassword(
                email,
                name,
                newPassword,
            );
            res.status(200).json(result);
        } catch (erro) {
            return res.status(400).json({ erro: erro.message });
        }
    }
}

module.exports = new UserController();
