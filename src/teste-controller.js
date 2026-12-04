const OrdemServicoController = require('./controllers/OrdemServicoController');

const controller = new OrdemServicoController();

const ordem = controller.criar({
    clienteId: 1,
    equipamentoId: 1,
    descricaoDefeito: 'Computador nao liga'
});

console.log('ORDEM CRIADA:');
console.log('ID:', ordem.id);
console.log('Status:', ordem.getStatus());

console.log('TOTAL DE ORDENS:', controller.listarTodas().length);