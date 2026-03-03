const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: "Token não fornecido" });
    }

    const parts = authHeader.split(" ");

    if (parts.length !== 2) {
        return res.status(401).json({ message: "Erro no formato do token" });
    }

    const [scheme, token] = parts;

    if (scheme.toLowerCase() !== "bearer") {
        return res.status(401).json({ erro: "Token malformatado;" });
    }

    jwt.verify(token, process.env.CHAVE_JWT, (err, decoded) => {
        if (err) {
            return res
                .status(401)
                .json({ erro: "token inválido ou expirado." });
        }

        req.userId = decoded.id;
        req.userRole = decoded.role;

        return next();
    });
};
