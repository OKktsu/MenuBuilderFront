# MenuBuilder: painel web

Painel em **Angular** do MenuBuilder, um sistema de cardápios digitais acessados por QR Code. Restaurantes montam e atualizam o cardápio aqui, sem nova publicação.

**[Abrir a demonstração](https://menu-builder-front.vercel.app/login)** · entre com `demo@example.com`, senha `demo1234` · [ver o cardápio público](https://menu-builder-front.vercel.app/menu/cantina-do-largo)

![Painel do MenuBuilder com a prévia do cardápio](docs/tela.webp)

Este repositório é o painel. A API em ASP.NET Core está em [MenuBuilderBack](https://github.com/OKktsu/MenuBuilderBack).

## Funcionalidades
- Cadastro, login e aceite de convite para funcionários
- Gestão da empresa, funcionários e cargos com permissões
- Montagem do cardápio: categorias e itens
- Cardápio público acessado por QR Code
- Página de analytics

## Stack
- Angular 17 com componentes standalone e TypeScript
- Tailwind CSS
- Autenticação JWT com interceptor HTTP e guards de rota
- Deploy na Vercel

## Como rodar
```bash
npm install
npm start
```
Abra `http://localhost:4200`. A URL da API fica em `src/environments/`.
