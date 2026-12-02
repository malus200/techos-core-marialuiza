
class Usuario {
    #senhaHash;

    constructor(nome, email, senhaHash) {
        if (!email || !email.includes('@')) {
            throw new Error('E-mail inválido.');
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
