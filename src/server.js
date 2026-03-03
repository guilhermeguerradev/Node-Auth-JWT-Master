require("dotenv").config();
const app = require("./app");
const path = require("path");
const fs = require("fs");

const dbPath = path.join(__dirname, "src", "database", "users.json");

const checkDatabase = () => {
    if (!fs.existsSync(dbPath)) {
        console.log("Criando banco de dados inicial");
        fs.writeFileSync(dbPath, JSON.stringify([], null, 2));
        console.log("Criado com sucesso");
    }
};

checkDatabase;

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
