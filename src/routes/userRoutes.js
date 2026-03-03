const express = require("express");
const userController = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");

const routes = express.Router();

routes.post("/login", userController.login);
routes.post("/create", userController.create);
routes.patch("/reset-password", userController.resetPassword);
routes.post("/:id", userController.login);

routes.get("/", authMiddleware, userController.findAll);
routes.get("/email/:email", authMiddleware, userController.findByEmail);

routes.put("/update/:id", authMiddleware, userController.update);
routes.delete("/:id", authMiddleware, userController.delete);

module.exports = routes;
