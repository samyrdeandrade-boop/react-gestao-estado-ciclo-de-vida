# Gestão de Estado e Ciclo de Vida em React

## Descrição do Projeto

Este projeto foi desenvolvido como atividade prática do curso
Full Stack Web Development da Master D, com o objetivo de
consolidar conhecimentos sobre gestão de estado, componentes
React e ciclo de vida utilizando os hooks useState e useEffect.

A aplicação é composta por três componentes independentes:
um contador, um relógio digital e uma lista de tarefas com
persistência de dados no localStorage.

## Tecnologias Utilizadas

- React
- JavaScript (ES6+)
- JSX
- HTML5
- CSS3
- Vite
- Node.js
- LocalStorage
- ESLint
- Prettier

## Funcionalidades

### Contador

- Incrementar e decrementar valores.
- Apresentar o valor atual do contador.
- Gerenciar o estado local utilizando useState.

### Relógio Digital

- Apresentar a hora atual do dispositivo.
- Atualizar automaticamente a cada segundo.
- Utilizar useEffect e setInterval.
- Permitir mostrar e ocultar o relógio.
- Encerrar o temporizador através de clearInterval
  quando o componente é desmontado.

### Lista de Tarefas

- Adicionar novas tarefas.
- Remover tarefas existentes.
- Utilizar um campo de texto controlado.
- Impedir a adição de tarefas vazias.
- Armazenar tarefas no localStorage.
- Recuperar as tarefas ao recarregar a página.
- Sincronizar o armazenamento através de useEffect.

## Estrutura do Projeto

```text
gestao-estado/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Contador.jsx
│   │   ├── Relogio.jsx
│   │   └── ListaTarefas.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Como Executar o Projeto

### Pré-requisitos

- Node.js
- npm

### Instalação das Dependências

```bash
npm install
```

### Executar o Servidor de Desenvolvimento

```bash
npm run dev
```

Aceder à aplicação através do endereço:

http://localhost:5173

## Conceitos Praticados

- Criação e organização de componentes React.
- Separação de responsabilidades.
- Gestão de estado local com useState.
- Gestão de efeitos colaterais com useEffect.
- Montagem, atualização e desmontagem de componentes.
- Limpeza de recursos e temporizadores.
- Renderização condicional.
- Manipulação de eventos.
- Inputs controlados.
- Manipulação de arrays com map, filter e spread operator.
- Conversão de dados com JSON.parse e JSON.stringify.
- Persistência de dados no navegador.
- Layout responsivo utilizando CSS Grid e Flexbox.

## Testes Funcionais Realizados

- [x] Incremento e decremento do contador.
- [x] Atualização automática do relógio.
- [x] Montagem e desmontagem do relógio.
- [x] Execução da função de limpeza do temporizador.
- [x] Adição de tarefas.
- [x] Remoção de tarefas.
- [x] Persistência das tarefas após recarregar a página.

## Observações Técnicas

O carregamento inicial das tarefas utiliza useEffect com
um array de dependências vazio, conforme solicitado no
enunciado da atividade.

Foi utilizada uma exceção pontual na regra
react-hooks/set-state-in-effect do ESLint para respeitar
a implementação exigida pelo exercício.

## Conclusão

O desenvolvimento deste projeto permitiu compreender
a importância da separação de responsabilidades entre
componentes, da gestão de estado e da sincronização
de efeitos no React.

A atividade também permitiu aplicar conhecimentos
previamente adquiridos em JavaScript e CSS na construção
de uma aplicação funcional e responsiva.

## Autor

Samyr de Andrade Benício da Silva

Estudante de Full Stack Web Development - Master D

Dezembro de 2026

## Estado do Projeto

Concluído.