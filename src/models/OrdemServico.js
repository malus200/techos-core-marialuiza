class OrdemServico {
    #status;

    constructor(id, clienteId, equipamentoId, descricaoDefeito) {
        if (!descricaoDefeito) {
            throw new Error('A descricao do defeito e obrigatoria.');
        }

        this.id = id;
        this.clienteId = clienteId;
        this.equipamentoId = equipamentoId;
        this.descricaoDefeito = descricaoDefeito;
        this.#status = 'ABERTA';
        this.dataAbertura = new Date();
    }

    getStatus() {
        return this.#status;
    }

    atualizarStatus(novoStatus) {
        const statusPermitidos = ['ABERTA', 'EM_ANDAMENTO', 'CONCLUIDA'];

        if (!statusPermitidos.includes(novoStatus)) {
            throw new Error('Status invalido.');
        }

        this.#status = novoStatus;
    }
}

module.exports = OrdemServico;