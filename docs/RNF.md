
# Requisitos Não Funcionais (RNF) — TechOS

## 1. Desempenho

- **RNF01 [Desempenho]:** Os endpoints da API devem responder em até 250 milissegundos sob 50 requisições simultâneas.

- **RNF02 [Desempenho]:** O sistema deve carregar suas páginas principais em até 3 segundos em uma conexão de internet estável.

## 2. Segurança

- **RNF03 [Segurança - OWASP]:** As senhas dos usuários devem ser armazenadas utilizando hash bcrypt ou password_hash, com custo mínimo de 10.

- **RNF04 [Segurança - JWT]:** As rotas privadas devem exigir autenticação por token Bearer JWT, com expiração de 8 horas.

## 3. Acessibilidade

- **RNF05 [Acessibilidade - WCAG 2.1]:** O sistema deve apresentar contraste mínimo de 4,5:1 entre textos e seus fundos.

- **RNF06 [Acessibilidade - WCAG 2.1]:** Todas as funcionalidades principais devem permitir navegação completa pelo teclado, sem necessidade de utilizar o mouse.

## 4. Confiabilidade

- **RNF07 [Confiabilidade]:** O sistema deve manter disponibilidade mínima de 99% durante o período mensal de operação.

## 5. Manutenibilidade

- **RNF08 [Manutenibilidade]:** O código-fonte deve utilizar nomes descritivos e organização modular, mantendo cada arquivo JavaScript com no máximo 300 linhas de código.
