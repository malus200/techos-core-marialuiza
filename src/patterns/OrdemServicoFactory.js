const OrdemServico = require('../models/OrdemServico');

class OrdemServicoFactory {
    static criar(dados) {
        return new OrdemServico(
            dados.id,
            dados.clienteId,
            dados.equipamentoId,
            dados.descricaoDefeito
        );
    }
}

module.exports = OrdemServicoFactory;