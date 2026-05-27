# Sistema de Pedidos - Migração para Arquitetura Modular por Domínio (Contextos Delimitados)

## 🎓 Identificação Escolar
* **Disciplina:** Arquitetura de Sistemas
* **Professor:** Prof. Dr. Renato William Rodrigues de Souza
* **Curso:** Análise e Desenvolvimento de Sistemas
* **Instituição:** IFCE - Campus Boa Viagem

---

## 🚀 Sobre o Projeto (Evolução Definitiva)

Este projeto documenta a etapa final de maturação do sistema de pedidos da Pastelaria do Zé. Após a organização em camadas e a subsequente estruturação no padrão MVC Tradicional (Atividade 05), o software foi completamente refatorado para uma **Arquitetura Modular baseada em Domínios (Domain-Driven Design / Contextos Delimitados)**.

O objetivo principal desta evolução é quebrar as divisões puramente técnicas do MVC tradicional (que agrupava arquivos por natureza de código e gerava o crescimento desordenado de pastas genéricas) e reorganizar a aplicação com foco em **contextos de negócio autônomos**, preparando o sistema para alta escalabilidade e isolamento de escopo.

---

## 🛠️ Organização Estrutural dos Módulos (/src/modules/)

A nova árvore de diretórios do sistema reflete rigorosamente a divisão por domínios funcionais e responsabilidades bem delimitadas:

```text
/src
  ├── /modules
  │     ├── /auth             # Domínio estrutural preparado para controle de acessos e identidade
  │     │
  │     ├── /products         # Domínio de Produtos (Catálogo)
  │     │     ├── /entities   # Classe anatômica Produto.js
  │     │     └── /services   # ProductService (Centraliza o Padrão Factory)
  │     │
  │     ├── /orders           # Domínio de Pedidos (Core Operacional)
  │     │     ├── /controllers# PedidoController enxuto e desengordurado
  │     │     ├── /entities   # Entidades puras Pedido.js e ItemPedido.js
  │     │     ├── /repositories# PedidoRepository (Isolamento do JSON Server via fetch)
  │     │     └── /services   # PedidoService (Gerenciador do Singleton e Observer)
  │     │
  │     ├── /payments         # Domínio de Pagamentos e Finanças
  │     │     └── /services   # CalculadoraFinanceiraService (Regras fiscais e de desconto)
  │     │
  │     └── /shared           # Infraestrutura Global e Transversal
  │           └── /middlewares# LoggerMiddleware e ErrorHandler (Padrão Middleware)
  │
  └── /views
        └── pedidoView.js     # Interface JavaScript (Única camada externa aos módulos)

```

---

## 📐 Padrões de Projeto Consolidados e Objetivos

* **Factory:** Encapsulado em `ProductService.js`, centralizando a criação física de produtos baseada no identificador selecionado, sem expor tabelas de preço para a View.
* **Singleton:** Aplicado na classe `PedidoService` para blindar o estado em memória do carrinho de compras ativo, garantindo consistência única em toda a execução.
* **Repository:** Implementado em `PedidoRepository.js`, encapsulando toda a lógica de persistência assíncrona com o JSON Server, isolando a API Fetch do restante da lógica de negócio.
* **Observer:** Conecta a camada reativa da `pedidoView.js` às mudanças de estado em `PedidoService.js`, forçando o DOM a atualizar-se de forma transparente sempre que itens são incluídos.
* **Middleware (Padrão Interceptor):** Introduzido no módulo `shared` com o `LoggerMiddleware` (auditoria automática de ações) e o `ErrorHandler` (captura global e tratamento seguro de exceções de negócio).

---

## 📝 Engenharia Reversa e Análise Técnica (Parte 1, 7 e 11)

### 1. Limitações do MVC Tradicional Anterior

No MVC técnico padrão, as pastas são agrupadas por tipo de arquivo (`controllers/`, `services/`). Conforme o sistema cresce, domínios completamente distintos (como Produtos, Vendas, Cupons e Entregas) passam a habitar os mesmos diretórios genéricos. Isso gera o espalhamento das regras de negócio, poluição visual e dificulta a localização de componentes, além de propiciar acoplamentos cruzados invisíveis.

### 2. O Fenômeno dos "Controllers Gordos" (*Fat Controllers*)

No modelo purista anterior, o controlador acumulava excesso de atribuições: manipulava erros visuais, aplicava cálculos fiscais diretamente e orquestrava fluxos paralelos. Na nova arquitetura modular, o controlador foi reduzido a um mero despachante. Ele recebe os parâmetros da View, delega as regras para os respectivos serviços de domínio (`ProductService`, `CalculadoraFinanceiraService`) e devolve o payload resolvido, respeitando estritamente o Princípio de Responsabilidade Única (SRP).

### 3. Impacto na Facilidade de Navegação e Manutenção

Com a modularização orientada por domínio, a coesão espacial foi maximizada. Se uma regra de desconto progressivo ou uma alíquota de imposto precisar de alteração, o desenvolvedor atua cirurgicamente dentro da pasta `/payments/services`, sabendo que as classes estruturais de pedidos ou de interface gráfica estão completamente blindadas contra efeitos colaterais.

### 4. Influência na Gestão e Divisão de Equipas

No padrão MVC clássico, quando múltiplos desenvolvedores trabalham em funcionalidades paralelas (ex: um ajustando estoque e outro implementando cupons), ambos alteram inevitavelmente os mesmos diretórios centrais de controladores, gerando recorrentes conflitos de mesclagem de código (*merge conflicts*). Com os domínios isolados em módulos, diferentes squads ou programadores podem trabalhar de forma 100% independente nas pastas de seus respectivos escopos de negócio, otimizando o pipeline de entrega contínua.

---

## 📊 Tabela de Comparação Arquitetural (Parte 8)

| Critério de Avaliação | Padrão MVC Tradicional | Arquitetura Modular por Domínio |
| --- | --- | --- |
| **Organização Estrutural** | Técnica (agrupado por tipo de componente) | Funcional (agrupado por contexto de negócio) |
| **Escalabilidade** | Limitada pelo crescimento vertical de pastas unificadas | Elevada (novas funcionalidades criam novos módulos isolados) |
| **Acoplamento** | Moderado a Alto (fácil quebra de fronteiras) | Mínimo (fronteiras de contexto rígidas e delimitadas) |
| **Coesão de Código** | Baixa a Média (arquivos espalhados pelo projeto) | Altíssima (tudo sobre o mesmo domínio fica na mesma pasta) |
| **Tratamento de Erros** | Descentralizado (try/catch espalhados nas funções) | Centralizado (interceptado via Middleware global) |
| **Facilidade de Manutenção** | Risco de impactos em cascata por falta de isolamento | Segura e focada por conter as alterações no escopo do módulo |
| **Navegação no Projeto** | Confusa em sistemas complexos e extensos | Direta, previsível, contextualizada e limpa |

---

## 🗂️ Simulação de Gestão de Equipa - Backlog Ágil (Parte 11)

Para mimetizar o fluxo de gerenciamento de um projeto corporativo real, a refatoração do sistema foi mapeada no seguinte backlog de Issues/Tarefas técnicas:

* **TASK-01 (Shared & Infra):** Implementação do ecossistema interceptor global. Criação do middleware de auditoria (`LoggerMiddleware`) e do interceptor de exceções (`ErrorHandler`) para blindar as interações do DOM.
* **TASK-02 (Products Domain):** Isolamento da entidade de dados e encapsulamento da tabela de preços vigentes do menu dentro da Factory do `ProductService`.
* **TASK-03 (Orders Core):** Refatoração e acoplamento do `PedidoRepository` para conexão assíncrona HTTP REST estável com o JSON Server, além de configurar o Singleton gerenciador do carrinho.
* **TASK-04 (Payments Domain):** Construção isolada do serviço de inteligência financeira (`CalculadoraFinanceiraService`), centralizando as deduções automáticas de desconto progressivo e taxas.
* **TASK-05 (Views Interface):** Limpeza do arquivo `pedidoView.js`, removendo lógicas remanescentes, aplicando a escuta reativa do Observer e injetando os middlewares protetores do fluxo.

---

## 🚦 Instruções de Execução

### Pré-requisitos

Instale o ambiente do **Node.js** em sua máquina.

1. **Clonar e Acessar o Projeto:**
```bash
git clone LINK_DO_REPOSITORIO

```


2. **Ativação da API Fake REST (JSON Server):**
Instale o pacote globalmente e inicialize o monitoramento dos endpoints de persistência executando na raiz:
```bash
npm install -g json-server
json-server --watch db.json

```


3. **Execução do Frontend:**
Abra o arquivo `index.html` obrigatoriamente através de um servidor HTTP local (como a extensão **Live Server** do VS Code).
> **Nota Crítica de Execução:** Como a aplicação consome módulos nativos do ES6 (`type="module"`), o navegador efetuará o bloqueio das chamadas caso o arquivo seja aberto por duplo clique direto via protocolo de arquivo (`file://`). Certifique-se de acessar utilizando `http://localhost`.