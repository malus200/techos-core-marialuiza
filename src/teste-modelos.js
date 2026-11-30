const Usuario = require('./models/Usuario');
const Equipamento = require('./models/Equipamento');
const OrdemServico = require('./models/OrdemServico');

const usuario = new Usuario('Maria', 'maria@email.com', 'senha123');

const equipamento = new Equipamento(1, 1, 'Notebook Dell', 'DELL123');

const ordem = new OrdemServico(1, 1, 1, 'Notebook não liga');

console.log('USUÁRIO:', usuario);
console.log('EQUIPAMENTO:', equipamento);
console.log('ORDEM DE SERVIÇO:', ordem);