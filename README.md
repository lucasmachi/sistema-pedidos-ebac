# Sistema de pedidos com Micro Frontends

Aplicação de pedidos dividida em três projetos independentes, integrados com **Webpack Module Federation** (`@module-federation/nextjs-mf`) em **Next.js 14 (Pages Router)** e JavaScript puro.

| Projeto | Porta | Papel |
| --- | --- | --- |
| `container` | 3000 | aplicação principal, consome os dois micros |
| `cardapio` | 3001 | micro com a lista de pratos e o botão "Adicionar ao pedido" |
| `pedido` | 3002 | micro que mostra os itens adicionados, total e botões de remover/limpar |

## Estrutura

```
pedidos-micro-frontends/
├── cardapio/
│   ├── components/Cardapio.js   componente exposto
│   ├── pages/                   página para testar o micro sozinho
│   ├── styles/globals.css
│   └── next.config.js           module federation (expõe ./Cardapio)
├── pedido/
│   ├── components/Pedido.js     componente exposto
│   ├── pages/
│   ├── styles/globals.css
│   └── next.config.js           module federation (expõe ./Pedido)
├── container/
│   ├── pages/index.js           importa os micros com React.lazy + Suspense
│   ├── styles/globals.css
│   └── next.config.js           module federation (consome cardapio e pedido)
└── package.json                 scripts para rodar tudo de uma vez
```

## Requisitos

- Node.js 18 ou superior
- npm

## Como rodar

### Opção 1: tudo de uma vez (na raiz do repositório)

```bash
npm install            # instala o concurrently
npm run install:all    # instala as dependências dos três projetos
npm run dev            # sobe os três projetos juntos
```

Depois abra http://localhost:3000.

### Opção 2: cada projeto separado

Abra um terminal para cada projeto, nesta ordem:

```bash
cd cardapio && npm install && npm run dev    # http://localhost:3001
cd pedido && npm install && npm run dev      # http://localhost:3002
cd container && npm install && npm run dev   # http://localhost:3000
```

### Testar cada micro individualmente

Com o micro rodando, a página inicial dele exibe só o próprio componente:

- http://localhost:3001 mostra o cardápio (os botões disparam o evento, mas nada escuta)
- http://localhost:3002 mostra o pedido (vazio, esperando eventos)

### Build de produção

```bash
npm run build && npm run start   # dentro de cada projeto
```

> Os micros precisam estar no ar antes de abrir o container, porque é de lá que o container carrega os componentes.

## Como funciona o Module Federation

- **cardapio** expõe `./Cardapio` e **pedido** expõe `./Pedido`, ambos pelo arquivo `static/chunks/remoteEntry.js`.
- O **container** declara os dois como `remotes` no `next.config.js` e importa assim:

```js
const Cardapio = React.lazy(() => import('cardapio/Cardapio'));
const Pedido = React.lazy(() => import('pedido/Pedido'));
```

- Cada import é renderizado dentro de um `Suspense`, que mostra "Carregando..." enquanto o micro é baixado.
- Os micros só são carregados no navegador (o container espera a montagem da página antes de renderizá-los).
- `react` e `react-dom` são compartilhados automaticamente pelo plugin, garantindo uma única instância do React entre os projetos.
- As URLs dos micros podem ser trocadas pelas variáveis de ambiente `URL_CARDAPIO` e `URL_PEDIDO` ao rodar o container.

## Como funciona a comunicação entre os micros

Os micros não se conhecem. A comunicação é feita por **evento global do navegador**, com o nome `pedido:adicionar`:

1. No micro **cardápio**, ao clicar em "Adicionar ao pedido", o componente dispara:

```js
window.dispatchEvent(new CustomEvent('pedido:adicionar', { detail: prato }));
```

2. No micro **pedido**, o componente escuta o evento com `window.addEventListener` dentro de um `useEffect` e adiciona o prato recebido (`event.detail`) à lista de itens.

3. O listener é removido quando o componente desmonta.

Assim os dois projetos continuam independentes: o único contrato entre eles é o nome do evento e o formato do prato (`id`, `nome`, `descricao`, `preco`).

## Responsividade

- a grade de pratos usa `grid` com `auto-fit`, ajustando as colunas ao tamanho da tela
- o container usa duas colunas e passa para uma coluna em telas de até 768px

## Observações

- Versões do Next.js compatíveis com o Module Federation: 12 a 15, somente com Pages Router. Este projeto usa a 14.
- `webpack` e `enhanced-resolve` estão fixados via `overrides` no `package.json` de cada projeto para evitar uma incompatibilidade de versões mais recentes com o plugin.
