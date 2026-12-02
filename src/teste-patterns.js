const DatabaseSingleton = require('./patterns/DatabaseSingleton');
const OrdemServicoFactory = require('./patterns/OrdemServicoFactory');

const conexao1 = new DatabaseSingleton();
const conexao2 = new DatabaseSingleton();

console.log('--- TESTE SINGLETON ---');
console.log('Mesma instancia:', conexao1 === conexao2);

console.log('--- TESTE FACTORY ---');

const ordem = OrdemServicoFactory.criar({
    id: 1,
    clienteId: 1,
    equipamentoId: 1,
    descricaoDefeito: 'Notebook nao liga'
});

console.log('Ordem criada:', ordem.id);
console.log('Status:', ordem.getStatus());