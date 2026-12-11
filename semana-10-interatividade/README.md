# Lunanda Store

Aplicação interativa de compras desenvolvida com React e Tailwind CSS para praticar gerenciamento de estados, eventos e validação de formulários.

## Objetivo

Compreender o funcionamento do hook `useState`, a atualização de estados, a imutabilidade dos dados e a interação entre componentes.

## Funcionalidades

### 1. Contador
- Incrementar e decrementar valores.
- Reiniciar o contador.
- Gerenciar o valor utilizando `useState`.

### 2. Carrinho de compras
- Listagem de produtos.
- Adição e remoção de produtos.
- Atualização automática do valor total.
- Feedback visual ao adicionar produtos.

### 3. Checkout
- Formulário com nome e e-mail.
- Validação de campos obrigatórios.
- Mensagens de erro.
- Feedback visual de sucesso.

## Componentes

- `Counter`: contador interativo.
- `ProductCard`: apresentação dos produtos.
- `Cart`: gerenciamento dos itens e cálculo do total.
- `Checkout`: formulário de finalização da compra.
- `App`: integração dos componentes e gerenciamento do carrinho.

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- Tailwind CSS
- Vite

## Conceitos praticados

- `useState`
- Eventos `onClick`, `onChange` e `onSubmit`
- Props
- Spread operator
- Imutabilidade do estado
- Métodos `map`, `filter` e `reduce`
- Validação de formulários

## Reflexão: por que não devemos mutar o estado diretamente?

Não devemos modificar o estado diretamente porque o React depende de atualizações de estado para identificar quando precisa renderizar novamente um componente.

Ao utilizar métodos como `push()` diretamente no estado, modificamos o array original, mantendo a mesma referência de memória. Isso pode impedir que o React identifique corretamente a alteração.

O spread operator permite criar uma nova cópia do array, preservando os elementos anteriores e adicionando novos valores.

Por exemplo:

```javascript
setCarrinho([...carrinho, produto]);
```

Dessa maneira, o React recebe uma nova referência do array e consegue identificar a atualização do estado, realizando a renderização necessária.

## Autor

Lunanda © 2026

*Construindo conhecimento, um código por vez.*
