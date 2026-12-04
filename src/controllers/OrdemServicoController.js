const OrdemServicoFactory = require('../patterns/OrdemServicoFactory');

class OrdemServicoController {
    constructor() {
        this.ordens = [];
    }

    listarTodas() {
        return this.ordens;
    }

    criar(dados) {
        const novaOrdem = OrdemServicoFactory.criar({
            ...dados,
            id: dados.id ?? this.ordens.length + 1
        });

        this.ordens.push(novaOrdem);

        return novaOrdem;
    }
}

module.exports = OrdemServicoController;