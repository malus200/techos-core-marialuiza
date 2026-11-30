# Dossiê de Concepção — Projeto TechOS

**Instituição:** SENAI Belo Jardim  
**Curso:** Técnico em Desenvolvimento de Sistemas  
**Docente:** Ryan Oliveira  
**Desenvolvedora:** Maria Luiza Santos  
**Projeto:** TechOS — Sistema de Gestão de Ordens de Serviço

## 1. Apresentação do Projeto

O TechOS é um sistema desenvolvido com o objetivo de organizar e facilitar o gerenciamento de ordens de serviço da empresa TechServices.

O sistema busca permitir o cadastro de clientes e equipamentos, a abertura de ordens de serviço, o acompanhamento dos atendimentos e a geração de relatórios.

## 2. Arquitetura do Sistema

O projeto utiliza uma arquitetura de três camadas:

- **Frontend:** responsável pela interface e interação com o usuário, utilizando HTML5, CSS3 e JavaScript.
- **Backend:** responsável pelas regras de negócio e processamento das solicitações, utilizando Node.js.
- **Banco de dados:** responsável pelo armazenamento das informações, utilizando MySQL.

O diagrama completo está disponível em `docs/arquitetura-techos.png`.

## 3. Requisitos Não Funcionais

Foram definidos oito requisitos não funcionais, envolvendo:

- Desempenho.
- Segurança.
- Acessibilidade.
- Confiabilidade.
- Manutenibilidade.

Esses requisitos estabelecem critérios mensuráveis para garantir qualidade, segurança e organização no sistema.

## 4. Histórias de Usuário

Foram elaboradas seis histórias de usuário:

1. Login do usuário.
2. Cadastro de clientes.
3. Cadastro de equipamentos.
4. Abertura de ordem de serviço.
5. Atualização do status da ordem de serviço.
6. Geração de relatório.

As histórias foram registradas como Issues no GitHub, utilizando critérios de aceitação no formato BDD.

## 5. Estimativas do Backlog

Foi utilizada a sequência Fibonacci para estimar a complexidade das histórias de usuário.

A pontuação total estimada foi de 37 pontos, considerando esforço, complexidade e validações necessárias.

## 6. Organização e Planejamento

O projeto é acompanhado por um quadro Kanban no GitHub Projects, contendo cinco etapas:

- Backlog.
- To Do.
- In Progress.
- Validation.
- Done.

O planejamento geral foi dividido em quatro Sprints:

- Sprint 1: Concepção.
- Sprint 2: Estrutura POO/MVC.
- Sprint 3: Frontend e API REST.
- Sprint 4: MySQL, Testes e Deploy.

## 7. Compromissos de Desenvolvimento

O desenvolvimento seguirá boas práticas de programação, organização dos arquivos, controle de versão com Git e atualização frequente do repositório.

Também serão realizados registros de progresso, testes e acompanhamento das atividades pelo Kanban.

## 8. Stack Tecnológica

A stack escolhida para o backend foi Node.js, devido à integração com JavaScript, ao suporte a operações assíncronas e ao ecossistema de bibliotecas NPM.

As demais tecnologias previstas são HTML5, CSS3, JavaScript e MySQL.

## 9. Conclusão

O primeiro bloco do projeto TechOS estabeleceu sua estrutura inicial, arquitetura, requisitos, planejamento, histórias de usuário e tecnologias.

Essa etapa prepara a base para os próximos encontros, nos quais serão desenvolvidas a estrutura orientada a objetos, a arquitetura MVC e as funcionalidades do sistema.

**Repositório GitHub:** https://github.com/malus200/techos-core-marialuiza

**Quadro Kanban:** https://github.com/users/malus200/projects/3/views/1