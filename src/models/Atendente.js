const Usuario = require('./Usuario');

class Atendente extends Usuario {
    constructor(nome, email, senhaHash) {
        super(nome, email, senhaHash);

        this.perfil = 'ATENDENTE';
    }

    obterPermissoes() {
        return ['CADASTRAR_CLIENTE', 'ABRIR_OS', 'VISUALIZAR_OS'];
    }
}

module.exports = Atendente;