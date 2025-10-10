# ⚡ Dt-money React
<p align="center">
  
  <img alt="GitHub All Releases" src="https://img.shields.io/github/downloads/emanuelhenrique-dev/dt-money/total?logo=GitHub&style=flat-square">
  
  <img alt="GitHub top language" src="https://img.shields.io/github/languages/top/emanuelhenrique-dev/dt-money" />
  
  <img alt="GitHub language count" src="https://img.shields.io/github/languages/count/emanuelhenrique-dev/dt-money" />
  
  <img alt="Repository size" src="https://img.shields.io/github/repo-size/emanuelhenrique-dev/dt-money" />

  <img alt="GitHub commit activity (branch)" src="https://img.shields.io/github/commit-activity/t/emanuelhenrique-dev/dt-money">

  <a href="https://github.com/emanuelhenrique-dev/dt-money/commits/master">
    <img alt="GitHub last commit" src="https://img.shields.io/github/last-commit/emanuelhenrique-dev/dt-money" />
  </a>

  <a href="https://github.com/emanuelhenrique-dev/dt-money/issues">
    <img alt="Repository issues" src="https://img.shields.io/github/issues/emanuelhenrique-dev/dt-money" />
  </a>
</p>


Aplicação para registra a entrada e saida e total de fundos.

## 🚀 Tecnologias

- React
- TypeScript
- Styled-Components
- Vite
- Zod (validação de dados)
- JSON Server
- Axios
- zod

## 📦 Funcionalidades

- Integração com API fake (JSON Server)
- Listagem de itens com dados vindos da API
- Finalização de pedido com formulário validado na busca
- Componentes otimizados com memo, useMemo e useCallback

## 📝 Coisas aprendidas

Durante o desenvolvimento, algumas experiências importantes foram:  

- Criação de uma API REST fake com JSON Server para simular backend.
- Otimização de re-renders usando ferramentas de memoização do React.
- Organização de projeto com separação de responsabilidades (hooks, services, context, etc).
- Compreensão profunda do ciclo de vida dos componentes e como o React trata atualizações de estado



## 📝 Otimização

Durante o desenvolvimento, o projeto teve foco em entendimento e controle do ciclo de renderização do React, usando ferramentas como:  

- React.memo para evitar renders desnecessários de componentes.
- useCallback e useMemo para memoizar funções e valores derivados.
- useContextSelector (ou abordagem similar) para evitar re-renderizações globais indesejadas.
- Separação lógica entre componentes puros e conectados.
- Uso do React DevTools Profiler para identificar gargalos.
```ts
// Exemplo de memoização de função com useCallback
const handleAddToCart = useCallback((item: Product) => {
  dispatch({ type: 'ADD_ITEM', payload: item });
}, [dispatch]);

// Exemplo de memoização de valor com useMemo
const totalItems = useMemo(() => {
  return cart.reduce((acc, item) => acc + item.quantity, 0);
}, [cart]);
```

