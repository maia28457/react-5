# Meu Projeto React Router

Aplicação multipáginas (SPA) feita com **React**, **React Router** e **Tailwind CSS**, criada como atividade prática de roteamento no front-end.

## Funcionalidades

- 3 rotas: **Home**, **Listagem** e **Detalhes**
- NavBar fixa no topo, responsiva com Tailwind CSS
- `NavLink` com destaque visual no link da página ativa
- Layout padrão com `Outlet` (NavBar e rodapé não se repetem em cada página)
- Rota dinâmica `/item/:id` usando o hook `useParams` para capturar o ID da URL
- Tratamento de item não encontrado (ex.: `/item/99`)

## Tecnologias

- React
- Vite
- react-router-dom
- Tailwind CSS

## Rotas

| Caminho     | Página   | Descrição                             |
|-------------|----------|---------------------------------------|
| `/`         | Home     | Página inicial                        |
| `/listagem` | Listagem | Lista de produtos com link de detalhes |
| `/item/:id` | Detalhes | Detalhes do produto escolhido pelo ID |

## Como rodar o projeto

1. Clone o repositório:

   ```bash
   git clone https://github.com/SEU-USUARIO/meu-projeto-router.git
   ```

2. Entre na pasta e instale as dependências:

   ```bash
   cd meu-projeto-router
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Abra o endereço mostrado no terminal (geralmente `http://localhost:5173`).

## Estrutura de pastas

```
src/
├── components/
│   └── Layout.jsx      # NavBar, Outlet e rodapé
├── data/
│   └── produtos.js     # Dados de exemplo
├── pages/
│   ├── Home.jsx
│   ├── Listagem.jsx
│   └── Detalhes.jsx
├── App.jsx             # Definição das rotas
└── main.jsx            # BrowserRouter
```

## Reflexão

**Qual é a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA (Single Page Application) com React Router?**

No roteamento tradicional, cada página é um arquivo `.html` separado armazenado no servidor (`index.html`, `sobre.html`, `contato.html`...). Quando o usuário clica em um link, o navegador faz uma nova requisição ao servidor, recebe um arquivo HTML completo e **recarrega a página inteira**. Isso significa baixar e processar novamente o HTML, o CSS e o JavaScript, além de perder o estado da tela, o que causa uma "piscada" e uma navegação mais lenta.

Em uma SPA com React Router existe **apenas um arquivo HTML**. O JavaScript é carregado uma única vez e o React Router observa a URL do navegador. Quando o usuário clica em um `Link` ou `NavLink`, o roteador impede o recarregamento, atualiza o endereço usando a API de histórico do navegador e troca somente os componentes que devem aparecer na tela (por exemplo, o conteúdo dentro do `Outlet`), mantendo a NavBar e o restante da estrutura intactos. O resultado é uma navegação mais rápida e fluida, que preserva o estado da aplicação.

Além disso, o React Router permite **rotas dinâmicas** com parâmetros de URL, como `/item/:id`. Com o hook `useParams`, um único componente de detalhes pode exibir qualquer item, bastando ler o ID presente no endereço. No modelo tradicional, seria necessário criar um arquivo HTML para cada item ou depender de lógica no servidor.

