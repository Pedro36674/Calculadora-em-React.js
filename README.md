# Calculadora - React + Vite

Uma calculadora web interativa desenvolvida em React com funcionalidades básicas e avançadas de cálculo.

## 📋 Visão Geral do Projeto

Este projeto implementa uma calculadora funcional com interface intuitiva. Utiliza React para gerenciar o estado da aplicação e Vite como ferramenta de build para desenvolvimento otimizado.

## ⚙️ Como Funciona

### Componentes Principais

- **App.jsx**: Componente raiz que estrutura a aplicação com título e renderiza o componente principal Botao.
- **Botao.jsx**: Componente principal que contém toda a lógica da calculadora, incluindo gerenciamento de estado e manipulação de eventos.
- **index.css**: Estilos da interface com layout em grid para os botões.

### Funcionalidades Básicas

A calculadora permite realizar operações matemáticas básicas:
- **Números**: 0-9 e ponto decimal (.)
- **Operadores**: Adição (+), Subtração (-), Multiplicação (*), Divisão (/)
- **Cálculo**: Pressione = ou Enter para calcular o resultado
- **Limpeza**: Botão C limpa toda a tela
- **Exclusão**: Botão ← remove o último caractere digitado

### Funcionalidades Avançadas

- **x²**: Calcula o quadrado do número atual
- **√**: Calcula a raiz quadrada (com validação para números negativos)
- **%**: Converte o número para percentagem (divide por 100)
- **1/x**: Calcula o inverso do número (recíproco)
- **-/+**: Inverte o sinal do número (positivo/negativo)

### Recursos Inteligentes

- **Entrada Manual**: Você pode digitar diretamente no campo de texto ou clicar nos botões
- **Validação**: Aceita apenas caracteres válidos (números, operadores, ponto)
- **Proteção contra Divisão por Zero**: Exibe mensagem de erro ao tentar dividir por zero
- **Smart Clear**: Após calcular um resultado, o próximo número substitui o resultado (a menos que seja um operador)
- **Suporte a Teclado**: Enter calcula o resultado automaticamente

### Gerenciamento de Estado

O componente utiliza `useState` para rastrear:
- **contas**: Valor atual exibido no display
- **limparNaProxima**: Flag que indica se o próximo clique em um número deve limpar o display (após um resultado)

### Validações

- Sanitização de entrada (remove caracteres inválidos)
- Tratamento de erros em cálculos com `try/catch`
- Prevenção de divisão por zero
- Validação de raiz quadrada (números negativos)

## 🚀 Como Usar

### Desenvolvimento

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

### Build

```bash
# Criar build de produção
npm build
```

### Linting

```bash
# Verificar código
npm lint
```

## 🛠️ Stack Tecnológico

- **React**: 19.2.4 - Para componentes e gerenciamento de estado
- **Vite**: 8.0.4 - Ferramenta de build rápida
- **ESLint**: 9.39.4 - Linting e qualidade de código

## 📐 Design da Interface

A calculadora utiliza um layout em grid com:
- Display de entrada/resultado no topo
- Grid de 4 colunas para os botões
- Cores em tom escuro (#272926) com texto branco
- Botões com hover e foco intuitivos
