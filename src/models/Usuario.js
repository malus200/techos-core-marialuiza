class Usuario {
    #senhaHash;

    constructor(nome, email, senhaHash) {
        if (!email || !email.includes('@')) {
            throw new Error('Email invalido.');
        }

        this.nome = nome;
        this.email = email;
        this.#senhaHash = senhaHash;
    }

    getSenhaHash() {
        return this.#senhaHash;
    }
}

module.exports = Usuario;