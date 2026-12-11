# TaskFlow — Gerenciador de Tarefas

Aplicação desenvolvida com React e Tailwind CSS para praticar compartilhamento de estados entre componentes e efeitos colaterais com `useEffect`.

## Objetivo

Compreender o fluxo de dados entre componentes, utilizando Lifting State Up e o hook `useEffect`.

## Funcionalidades

- Adicionar tarefas.
- Marcar tarefas como concluídas.
- Remover tarefas.
- Contabilizar tarefas pendentes e concluídas.
- Atualizar automaticamente o título da aba do navegador.
- Contar o tempo em que a página permanece aberta.

## Componentes

- `App`: componente pai, responsável pelo estado e pela lógica principal.
- `Formulario`: recebe a função de adicionar tarefas por props.
- `Lista`: recebe o array de tarefas e as funções de interação.

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- Tailwind CSS
- Vite

## Conceitos praticados

- Lifting State Up
- Props
- `useState`
- `useEffect`
- Array de dependências
- `setInterval` e `clearInterval`
- Cleanup de efeitos
- Spread operator
- Métodos `map` e `filter`

## Reflexão

### O que acontece se omitirmos o array de dependências do useEffect?

Quando omitimos o array de dependências, o `useEffect` é executado após toda renderização do componente. Isso pode provocar execuções desnecessárias e, dependendo da lógica, até gerar loops infinitos de renderização.

Quando utilizamos um array vazio `[]`, o efeito é executado na montagem do componente. Quando informamos dependências, ele é executado novamente sempre que uma delas muda.

### Como funciona o fluxo de dados no Lifting State Up?

O Lifting State Up consiste em mover o estado de um componente filho para um componente pai que seja compartilhado entre os componentes que precisam acessar esses dados.

O componente pai passa os dados para os filhos por meio de props. Quando um filho precisa modificar o estado, ele utiliza uma função recebida por props para comunicar essa ação ao pai.

Assim, os dados fluem de cima para baixo, enquanto os eventos e solicitações de alteração são comunicados de baixo para cima.

## Autor

Lunanda © 2026

*Construindo conhecimento, um código por vez.*
