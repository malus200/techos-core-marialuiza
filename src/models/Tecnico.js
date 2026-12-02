const Usuario = require('./Usuario');

class Tecnico extends Usuario {
    constructor(nome, email, senhaHash, especialidade) {
        super(nome, email, senhaHash);

        this.especialidade = especialidade;
        this.perfil = 'TECNICO';
    }

    obterPermissoes() {
        return ['VISUALIZAR_OS', 'FINALIZAR_OS'];
    }
}

module.exports = Tecnico;