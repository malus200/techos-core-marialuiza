# Estimativas do Backlog — TechOS

## 1. Método de estimativa

Para estimar a complexidade das histórias de usuário, foi utilizada a técnica de Pontos de História com a sequência Fibonacci: 1, 2, 3, 5, 8 e 13.

As estimativas consideram o esforço, a complexidade e as validações necessárias para desenvolver cada funcionalidade.

## 2. Tabela de estimativas

| ID | História de Usuário | Pontos |
|---|---|---:|
| US01 | Login do usuário | 8 |
| US02 | Cadastro de clientes | 3 |
| US03 | Cadastro de equipamentos | 5 |
| US04 | Abertura de ordem de serviço | 8 |
| US05 | Atualização do status da ordem de serviço | 5 |
| US06 | Geração de relatório | 8 |
| **Total** | | **37** |

## 3. Justificativa das estimativas

- **US01 — 8 pontos:** exige autenticação, validação de credenciais e proteção das rotas do sistema.
- **US02 — 3 pontos:** envolve cadastro, validação e armazenamento de dados dos clientes.
- **US03 — 5 pontos:** exige cadastro de equipamentos e relacionamento com os clientes.
- **US04 — 8 pontos:** envolve integração entre clientes e equipamentos, geração de protocolo único e controle inicial da ordem de serviço.
- **US05 — 5 pontos:** exige atualização e validação dos status das ordens de serviço.
- **US06 — 8 pontos:** envolve consulta, organização e apresentação de informações das ordens de serviço.

## 4. Distribuição nos Sprints

| Sprint | Atividades |
|---|---|
| Sprint 1 — Concepção | Planejamento, requisitos, arquitetura e documentação |
| Sprint 2 — Estrutura POO/MVC | Classes, modelos e organização do sistema |
| Sprint 3 — Frontend e API REST | Login, cadastro de clientes, equipamentos e ordens de serviço |
| Sprint 4 — MySQL, Testes e Deploy | Persistência, atualização de status, relatórios, testes e publicação |

## 5. Considerações finais

As estimativas ajudam a organizar o desenvolvimento do TechOS, permitindo distribuir as atividades conforme sua complexidade e acompanhar o progresso de cada Sprint.