const Tecnico = require('./models/Tecnico');
const Atendente = require('./models/Atendente');

const tecnico = new Tecnico(
    'Carlos',
    'carlos@email.com',
    'senha123',
    'Informatica'
);

const atendente = new Atendente(
    'Maria',
    'maria@email.com',
    'senha456'
);

console.log('--- TECNICO ---');
console.log('Nome:', tecnico.nome);
console.log('Perfil:', tecnico.perfil);
console.log('Especialidade:', tecnico.especialidade);
console.log('Permissoes:', tecnico.obterPermissoes());

console.log('--- ATENDENTE ---');
console.log('Nome:', atendente.nome);
console.log('Perfil:', atendente.perfil);
console.log('Permissoes:', atendente.obterPermissoes());