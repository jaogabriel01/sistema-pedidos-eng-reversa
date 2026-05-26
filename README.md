# Sistema de Pedidos - Evolução Arquitetural e Reestruturação de Software

## 🎓 Disciplina
Arquitetura de Sistemas [cite: 2, 4]  
**Professor:** Prof. Dr. Renato William Rodrigues de Souza [cite: 5]  
**Curso:** Análise e Desenvolvimento de Sistemas [cite: 6]  
**Instituição:** IFCE - Campus Boa Viagem [cite: 1, 29]  

---

## 🚀 Sobre o Projeto (Evolução)

Este projeto representa a evolução de um sistema monolítico de pedidos legados (analisado na Atividade 01) [cite: 10, 17] para um software maduro que segue as melhores práticas de engenharia e arquitetura de software[cite: 18]. O sistema original possuía alto acoplamento e baixa coesão, misturando manipulação de interface (DOM) com regras de negócio. 

A versão atual foi completamente reestruturada utilizando **Arquitetura em Camadas**, **Separação de Responsabilidades**, **Módulos ES6**, **Padrões de Projeto** e **Persistência Fake em API rest**[cite: 10, 11, 12, 13, 15, 67].

---

## 🛠️ Nova Estrutura Arquitetural (Camadas)

O sistema foi organizado seguindo a estrutura de pastas proposta[cite: 21]:

```text
/src
  ├── /models         # Entidades de dados puras (Pedido, Produto, ItemPedido)
  ├── /services       # Regras de negócio, Padrões de Projeto (Factory, Strategy, Observer)
  ├── /controllers    # Intermediador/Comunicação entre a Visão e a Lógica
  ├── /repositories   # Acesso e persistência de dados (JSON Server / API)
  └── /views          # Interface do usuário (Captura de eventos e renderização do DOM)

```

---

## 📐 Padrões de Projeto Aplicados

* 
**Factory (Obrigatório):** Implementado na classe `ProdutoFactory` para isolar e centralizar a criação de produtos e a definição de seus respectivos preços.


* 
**Singleton (Obrigatório):** Aplicado em `PedidoService` para garantir que o estado do carrinho de compras possua uma única instância global gerenciando o pedido atual.


* 
**Strategy (Opcional/Necessário):** Implementado através do `DescontoStrategy` para limpar condicionais complexas (`if/else`) de descontos, tornando as regras de taxas e promoções flexíveis e extensíveis.


* 
**Observer (Opcional/Necessário):** Aplicado para fazer com que a camada de Visão (`PedidoView`) reaja e se atualize automaticamente sempre que houver adição ou remoção de itens na camada de Serviço (`PedidoService`).


* 
**Repository (Opcional/Necessário):** Abstrai a persistência de dados isolando as chamadas de rede do restante da aplicação através do `PedidoRepository`.



---

## 📝 Justificativa Técnica (Parte 11)

### 1. Quais problemas foram resolvidos?

Foram eliminados o uso de variáveis globais que poluíam o escopo da aplicação, funções com múltiplas responsabilidades (que calculavam valores e alteravam o HTML ao mesmo tempo), duplicação de lógica e, principalmente, a dependência direta do DOM dentro das regras de negócio.

### 2. Como a arquitetura melhorou o sistema?

Ao separar o Frontend do Backend (Lógica Pura), o sistema ganhou independência tecnológica. Se no futuro houver a necessidade de trocar a interface de HTML/CSS puro para React ou Vue, toda a camada de negócios (`models` e `services`) poderá ser reaproveitada sem qualquer alteração.

### 3. Onde os padrões foram aplicados?

* A **Factory** gerencia o catálogo e criação de produtos no arquivo `ProdutoFactory.js`.


* O **Singleton** protege a consistência do carrinho dentro de `PedidoService.js`.


* O **Strategy** gerencia os algoritmos de desconto em `DescontoStrategy.js`.


* O **Observer** vincula o método de renderização da `PedidoView.js` aos gatilhos de mudança de estado do `PedidoService.js`.


* O **Repository** gerencia as requisições HTTP assíncronas em `PedidoRepository.js`.



### 4. Quais benefícios foram obtidos?

Alta coesão, baixo acoplamento, código limpo de fácil leitura, facilidade para implementar testes automatizados (como os testes criados em `testes.js` para cálculo de total e descontos) e prontidão para escalabilidade do sistema.

---

## 🚦 Como Executar o Projeto

### Prorrequisitos

É necessário possuir o `Node.js` instalado para rodar a API fake.

1. **Clone o repositório:**
```bash
git clone LINK_DO_REPOSITORIO

```


2. **Instale o JSON Server globalmente (caso não possua):**
```bash
npm install -g json-server

```


3. **Inicie o servidor de API fake:**
Na raiz do projeto, execute o comando para rodar o banco de dados simulado:
```bash
json-server --watch db.json

```



(O arquivo `db.json` será criado automaticamente se não existir, simulando a persistência de pedidos).


4. **Abra o projeto:**
Utilize uma extensão como o **Live Server** (do VS Code) para abrir o arquivo `index.html` no seu navegador.
> *Nota: Como o projeto utiliza Módulos ES6 (`type="module"`), abrir o arquivo HTML dando um duplo clique direto pode gerar erros de CORS no navegador. Sempre execute utilizando um servidor local.*


5. **Executar Testes de Unidade:**
Você pode chamar ou visualizar a execução dos testes criados abrindo o arquivo `src/testes.js` ou verificando as asserções de validação de descontos no console.



```

```