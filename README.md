# Sistema de Pedidos - Migração Arquitetural para MVC e Organização Estrutural de Software

## 🎓 Disciplina
Arquitetura de Sistemas   
**Professor:** Prof. Dr. Renato William Rodrigues de Souza  
**Curso:** Análise e Desenvolvimento de Sistemas
**Instituição:** IFCE - Campus Boa Viagem  

---

## 🚀 Sobre o Projeto (Evolução)

Este projeto representa a evolução contínua do sistema de pedidos da Pastelaria do Zé. Após a estruturação inicial em camadas realizada na Atividade 04, o software foi completamente reorganizado e reconstruído seguindo explicitamente o padrão arquitetural **MVC (Model-View-Controller)** tradicional. 

O objetivo central desta etapa é garantir o desacoplamento rígido entre a interface gráfica e o núcleo lógico da aplicação, distribuindo as responsabilidades de forma previsível e isolando os componentes por meio do fluxo unidirecional: **View ➔ Controller ➔ Service ➔ Repository ➔ Model**.

---

## 🛠️ Estrutura Organizada do Projeto (Parte 1 e 11)

A árvore de diretórios do sistema foi estruturada exatamente conforme as especificações do padrão arquitetural:

```text
/src
  ├── /models           # Entidades, estruturas de dados e comportamentos do domínio [cite: 180]
  │     ├── Produto.js 
  │     ├── Pedido.js 
  │     └── ItemPedido.js 
  ├── /controllers      # Captura de eventos, controle de fluxo e acionamento de serviços [cite: 198]
  │     └── PedidoController.js 
  ├── /services         # Lógica pura de negócios, regras de cálculo e estratégias [cite: 209]
  │     ├── PedidoService.js 
  │     └── DescontoService.js 
  ├── /repositories     # Persistência de dados e comunicação assíncrona com API [cite: 215]
  │     └── PedidoRepository.js 
  └── /views            # Interface gráfica, renderização visual e escuta de eventos [cite: 189]
        └── pedidoView.js 

```

---

## 📐 Aplicação dos Padrões de Projeto (Parte 2)

Para sanar as limitações de crescimento do MVC puro, o sistema utiliza padrões de projeto de forma integrada:

* 
**Factory:** Utilizada de forma isolada para encapsular e centralizar as regras de criação e precificação de produtos do cardápio.


* 
**Singleton:** Aplicado na classe `PedidoService` para manter uma instância global única que centraliza e protege o estado do carrinho de compras.


* 
**Repository:** Isola o acesso a dados externos na classe `PedidoRepository`, gerenciando de forma transparente a comunicação assíncrona via requisições HTTP com o JSON Server.


* 
**Strategy:** Implementado no arquivo `DescontoService.js` para gerenciar dinamicamente as diferentes taxas e promoções por faixas de preço, eliminando blocos de decisão (`if/else`) complexos.


* 
**Observer:** Estabelece a ligação reativa na qual a `pedidoView.js` se inscreve nas atualizações do `PedidoService.js`, forçando o DOM a renderizar os dados atualizados de forma automática toda vez que o carrinho sofrer alterações.



---

## 📝 Análise Arquitetural e Justificativas (Parte 7)

### 1. O MVC melhorou a organização?

**Sim.** A divisão clara em componentes específicos (`Models`, `Views`, `Controllers`) determinou um lugar padronizado para cada trecho de código, extinguindo as responsabilidades misturadas.

### 2. O sistema ficou mais desacoplado?

**Significativamente.** A interface do usuário (`View`) atua exclusivamente escutando eventos visuais e manipulando elementos visíveis, sem conhecer as regras financeiras de descontos ou as rotas de rede para persistência.

### 3. Onde ainda existem problemas?

O acoplamento direto da `View` em relação ao `Controller` cria uma dependência de assinaturas de métodos. Se a assinatura de controle mudar, a interface associada precisará ser alterada. Além disso, a View ainda depende fortemente de IDs rígidos mapeados no HTML corporativo.

### 4. O MVC seria suficiente para um sistema muito grande?

**Não de maneira isolada.** Em aplicações corporativas de grande escala, o MVC tradicional começa a atingir limites estruturais graves, demandando padrões complementares como microsserviços, CQRS ou Clean Architecture para evitar sobrecargas de arquivos.

### 5. Quais limitações você percebeu?

À medida que novas ações de tela são inseridas, os controladores passam a acumular múltiplos fluxos correlacionados, gerando um sintoma nocivo conhecido como **Controllers Gordos** (*Fat Controllers*), o que prejudica a legibilidade e escalabilidade do software.

### 6. Onde os Services ajudaram?

Os *Services* impediram o inchaço dos controladores, concentrando toda a carga de regras de negócio puras, validações e os cálculos matemáticos de checkout.

### 7. Onde os Repositories ajudaram?

Os *Repositories* blindaram a aplicação contra alterações na infraestrutura de persistência. Toda a sintaxe de requisições `fetch` e manipulação de formato JSON fica encapsulada, permitindo que a troca do banco de dados seja feita sem impactar a interface ou as regras de negócio.

---

## ⚠️ Os Problemas do Crescimento do MVC Tradicional (Parte 8)

Caso o ecossistema desta pastelaria se expandisse massivamente, os seguintes cenários críticos surgiriam na arquitetura purista adotada:

* 
**Controllers Gordos (*Fat Controllers*):** O controlador acumularia regras de fluxo de cupons, logística de entregas, cancelamentos e relatórios, quebrando o princípio de responsabilidade única.


* 
**Aumento do Acoplamento:** Modificações estruturais profundas nos objetos de modelo (`Models`) gerariam efeitos em cascata, exigindo alterações simultâneas nos controladores e exibições vinculadas.


* 
**Dificuldade de Navegação e Manutenção:** O desenvolvedor precisaria rastrear e abrir múltiplos arquivos e pastas distantes (`View` ➔ `Controller` ➔ `Service`) para realizar alterações em uma única funcionalidade trivial do sistema, elevando a complexidade operacional.



---

## 📊 Tabela de Comparação Arquitetural (Parte 9)

Abaixo, detalha-se a avaliação comparativa entre o modelo monolítico de partida e a arquitetura MVC otimizada com padrões de projeto:

| Critério | Sistema Original | MVC Refatorado |
| --- | --- | --- |
| **Organização** | Inexistente (código concentrado em arquivo monolítico legon) | Excelente (divisão estrutural padronizada por diretórios) 

 |
| **Coesão** | Baixa (funções exerciam múltiplas atribuições simultâneas) | Alta (cada componente possui responsabilidade atômica e única) 

 |
| **Acoplamento** | Crítico (regras de negócio acopladas ao DOM) | Baixo (módulos isolados por contratos e injeções) 

 |
| **Reutilização** | Nula (código amarrado à estrutura de tela) | Alta (Models e Services operam de maneira independente) |
| **Clareza estrutural** | Confusa, gerando débito técnico acumulado | Transparente, autodocumentada e legível |
| **Escalabilidade** | Inviável devido aos riscos de quebras em cascata | Moderada (preparada para crescer via modularização de serviços) |
| **Facilidade de manutenção** | Complexa e passível de inserção de bugs colaterais | Simplificada pelo isolamento e independência das camadas |

---

## 🚦 Como Executar o Projeto (Parte 4 e 5)

### Pré-requisitos

Certifique-se de possuir o ambiente do **Node.js** configurado localmente.

1. **Clone o repositório:**
```bash
git clone LINK_DO_REPOSITORIO

```


2. **Instalação do Servidor de API Rest Fake:**
Instale o módulo do `json-server` de forma global para simular o comportamento do banco de dados assíncrono:


```bash
npm install -g json-server

```


3. **Inicialização da API fake:**
Na raiz do seu projeto, execute o comando abaixo para ativar o monitoramento dos endpoints de persistência de pedidos:


```bash
json-server --watch db.json

```


4. **Execução do Frontend:**
Abra o arquivo principal `index.html` utilizando um servidor local de desenvolvimento (como a extensão **Live Server** do VS Code).
> **Nota Importante:** Devido à utilização de Módulos JavaScript (`type="module"`), o navegador efetuará o bloqueio de requisições caso o arquivo seja aberto por duplo clique direto (`file://`). Certifique-se de utilizar a execução via servidor HTTP local (`http://localhost`).


5. **Integração Externa (WhatsApp):**
Ao finalizar com sucesso um pedido preenchido, o sistema invocará as operações controladas e gerará de forma transparente a mensagem estruturada via API pública `wa.me`, redirecionando o fluxo de atendimento para o número parametrizado.



