class User {
    #id;
    #name;
    #email;
    #password;
    #role;
    #createAt;

    constructor(name, email, password, role = "standard") {
        this.#id = Date.now();
        this.#name = User.validateName(name);
        this.#email = User.validateEmail(email);
        this.#password = password;
        this.#role = role;
        this.#createAt = Date.now();
    }

    get id() {
        return this.#id;
    }
    get name() {
        return this.#name;
    }
    get email() {
        return this.#email;
    }
    get password() {
        return this.#password;
    }
    get role() {
        return this.#role;
    }

    set name(newName) {
        this.#name = validateName(newName);
    }

    set email(newEmail) {
        this.#email = validateEmail(newEmail);
    }

    static validateName(name) {
        if (!name || name.trim().length < 3) {
            throw new Error("Nome inválido: deve ter pelo menos 3 caracteres.");
        }
        return name.trim();
    }

    static validateEmail(email) {
        if (!email) {
            throw new Error("o e-mail é obrigatorio");
        }
        // texto + @ + texto + . + texto

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            throw new Error("formato do e-mail é inválido");
        }

        return email.trim().toLowerCase();
    }

    toJSON() {
        return {
            id: this.#id,
            name: this.#name,
            email: this.#email,
            password: this.#password,
            role: this.#role,
            createAt: this.#createAt,
        };
    }
}

module.exports = User;
