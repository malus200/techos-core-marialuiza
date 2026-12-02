const Usuario = require('./models/Usuario');
const Equipamento = require('./models/Equipamento');
const OrdemServico = require('./models/OrdemServico');

const usuario = new Usuario('Maria', 'maria@email.com', 'senha123');
const equipamento = new Equipamento(1, 1, 'Notebook Dell', 'DELL123');
const ordem = new OrdemServico(1, 1, 1, 'Notebook nao liga');

console.log('USUARIO:', usuario.nome, usuario.email);
console.log('EQUIPAMENTO:', equipamento.modelo, equipamento.getNumeroSerie());
console.log('ORDEM DE SERVICO:', ordem.getStatus());

ordem.atualizarStatus('EM_ANDAMENTO');

console.log('NOVO STATUS:', ordem.getStatus());