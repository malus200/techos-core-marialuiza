class Usuario {
    constructor(nome, email, senhaHash) {
        this.nome = nome;
        this.email = email;
        this.senhaHash = senhaHash;
    }
}

module.exports = Usuario;