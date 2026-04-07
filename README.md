<<<<<<< HEAD
# tgt-ui-angular
Biblioteca de componentes UI para angular.
=======
# TGT UI - Biblioteca de Componentes Angular

> Biblioteca de componentes reutilizaveis para aplicacoes web, construida com **Angular 19**.

## Visao Geral

O **TGT UI** e uma biblioteca de componentes Angular projetada para acelerar o desenvolvimento de interfaces de usuario. Originalmente criada para o projeto **Escolar AI** (sistema de gestao escolar), a biblioteca foi estruturada para ser **reutilizavel em outros projetos**.

Ela oferece um conjunto completo de elementos de UI prontos para uso, incluindo:

- **Formularios**: inputs, selects, checkboxes, radios, toggles, textareas
- **Layout**: modais, sidebars, dividers
- **Navegacao**: menu lateral, navbar, tabs
- **Feedback**: toasts, notificacoes, loaders, chips, steppers
- **Dados**: tabelas, grids editaveis, paginacao, listas, calendario
- **Utilitarios**: pipes de formatacao, mascaras, directives de permissao

## Tecnologias

| Tecnologia           | Versao     |
| -------------------- | ---------- |
| Angular              | 19.2.x     |
| Angular CDK          | 19.2.x     |
| ngx-mask             | 19.0.x     |
| RxJS                 | 7.8.x      |
| TypeScript           | 5.7.x      |
| SCSS                 | —          |

## Scripts Disponiveis

```bash
# Iniciar servidor de desenvolvimento
npm run start

# Build de producao
npm run build

# Build em modo watch (desenvolvimento)
npm run watch

# Rodar testes unitarios
npm run test
```

## Estrutura do Projeto

```
src/
  app/
    landing/            # Landing page do projeto
    shared/             # Biblioteca de componentes reutilizaveis
    app.component.ts    # Componente raiz
    app.config.ts       # Configuracao da aplicacao
  private/
    shared/
      DOCUMENTACAO.md   # Documentacao detalhada da shared library
  assets/               # Recursos estaticos
  styles.scss           # Estilos globais
  index.html            # HTML base
```

## Documentacao Detalhada

A referencia completa de todos os componentes, servicos, pipes, diretivas e utilitarios esta em:

[src/private/shared/DOCUMENTACAO.md](src/private/shared/DOCUMENTACAO.md)

Lá voce encontra:

- Todos os componentes com exemplos, inputs e outputs
- Servicos (Modal, Toast, Loader, Sidebar, Auth, etc.)
- Pipes de formatacao (CPF/CNPJ, CEP, telefone, etc.)
- Diretivas (tooltip, roles/permissao)
- Utilitarios (mascaras, device detection)
- Como reutilizar a shared em outro projeto

## Como Reutilizar em Outro Projeto

1. **Copie a pasta `shared/`** para o novo projeto Angular
2. **Instale as dependencias:**
   ```bash
   npm install @angular/cdk ngx-mask
   ```
3. **Configure `app.config.ts`:**
   ```ts
   import { provideEnvironmentNgxMask } from 'ngx-mask';
   export const appConfig: ApplicationConfig = {
     providers: [provideEnvironmentNgxMask(), /* demais providers */],
   };
   ```
4. **Adapte servicos especificos** (`UserService`, `MenuService`) ao contexto do novo projeto
5. **Ajuste o interceptor de autenticacao** com sua estrategia de token
>>>>>>> master
