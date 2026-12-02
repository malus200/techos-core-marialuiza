class Equipamento {
    #numeroSerie;

    constructor(id, clienteId, modelo, numeroSerie) {
        if (!modelo || !numeroSerie) {
            throw new Error('Modelo e número de série são obrigatórios.');
        }

        this.id = id;
        this.clienteId = clienteId;
        this.modelo = modelo;
        this.#numeroSerie = numeroSerie;
    }

    getNumeroSerie() {
        return this.#numeroSerie;
    }
}

module.exports = Equipamento;
