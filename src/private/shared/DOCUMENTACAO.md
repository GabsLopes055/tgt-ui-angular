]# Documentacao da Biblioteca Shared - Escolar AI

> Guia de referencia de todos os componentes, servicos, pipes, diretivas e utilitarios disponiveis na pasta `shared/`.

---

## Sumario

- [Componentes de Formulario](#componentes-de-formulario)
- [Componentes de Layout](#componentes-de-layout)
- [Componentes de Feedback e Status](#componentes-de-feedback-e-status)
- [Componentes de Navegacao](#componentes-de-navegacao)
- [Componentes de Dados e Visualizacao](#componentes-de-dados-e-visualizacao)
- [Componentes Especiais](#componentes-especiais)
- [Servicos](#servicos)
- [Pipes](#pipes)
- [Diretivas](#diretivas)
- [Utilitarios](#utilitarios)

---

## Componentes de Formulario

### `tgt-input`

Input de texto com suporte a mascaras (`ngx-mask`) e `FormControl`.

```html
<tgt-input [control]="meuForm.get('nome')" label="Nome completo" placeholder="Digite seu nome" [mask]="''" [readonly]="false"> </tgt-input>
```

| Input         | Tipo          | Default             | Descricao                                   |
| ------------- | ------------- | ------------------- | ------------------------------------------- |
| `control`     | `FormControl` | `new FormControl()` | Controle reativo do formulario              |
| `label`       | `string`      | `''`                | Label exibido acima do campo                |
| `placeholder` | `string`      | `''`                | Texto placeholder                           |
| `mask`        | `string`      | `''`                | Mascara `ngx-mask` (ex: `'000.000.000-00'`) |
| `type`        | `string`      | `'text'`            | Tipo do input (`text`, `date`, etc.)        |
| `readonly`    | `boolean`     | `false`             | Modo somente leitura                        |

**Imports internos:** `FormsModule`, `ReactiveFormsModule`, `NgxMaskDirective`, `NgxMaskPipe`

---

### `tgt-input-icon`

Input com icone lateral, botao limpar, suporte a mascaras e validacao visual.

```html
<tgt-input-icon [control]="meuForm.get('cpf')" icon="person" [iconPosition]="'left'" placeholder="000.000.000-00" mask="000.000.000-00" [error]="false" [disabled]="false" [border_radios]="false" [backGround]="'#f5f5f5'" [border]="true"> </tgt-input-icon>
```

| Input           | Tipo                  | Default               | Descricao                            |
| --------------- | --------------------- | --------------------- | ------------------------------------ |
| `control`       | `FormControl`         | `new FormControl('')` | controle reativo                     |
| `icon`          | `string`              |                       | Nome do Material Icon                |
| `iconPosition`  | `'left'` \| `'right'` | `'left'`              | Posicao do icone                     |
| `placeholder`   | `string`              | `''`                  | Texto placeholder                    |
| `mask`          | `string`              | `''`                  | Mascara `ngx-mask`                   |
| `type`          | `string`              |                       | Tipo do input (`date`, `text`, etc.) |
| `error`         | `boolean`             | `false`               | Exibe estado de erro                 |
| `disabled`      | `boolean`             | `false`               | Desabilita o campo                   |
| `border_radios` | `boolean`             | `false`               | Bordas arredondadas                  |
| `backGround`    | `string`              | `''`                  | Cor de fundo customizada             |
| `border`        | `boolean`             |                       | Se exibe borda                       |

**Imports internos:** `FormsModule`, `ReactiveFormsModule`, `NgxMaskDirective`

---

### `tgt-input-password`

Input de senha com toggle de visibilidade (mostrar/ocultar senha).

```html
<tgt-input-password [control]="meuForm.get('senha')" placeholder="Digite sua senha" [error]="false"> </tgt-input-password>
```

| Input         | Tipo                               | Default             | Descricao         |
| ------------- | ---------------------------------- | ------------------- | ----------------- |
| `control`     | `FormControl` \| `AbstractControl` | `new FormControl()` | Controle reativo  |
| `placeholder` | `string`                           | `''`                | Texto placeholder |
| `error`       | `boolean`                          | `false`             | Estado de erro    |
| `type`        | `string`                           |                     | Tipo do campo     |

**Imports internos:** `ReactiveFormsModule`

---

### `tgt-input-view`

Campo de exibicao de valor (somente leitura), com suporte a mascaras.

```html
<tgt-input-view label="CPF" [value]="'12345678900'" mask="000.000.000-00"> </tgt-input-view>
```

| Input   | Tipo     | Default | Descricao                        |
| ------- | -------- | ------- | -------------------------------- |
| `label` | `string` | `''`    | Label do campo                   |
| `value` | `any`    |         | Valor a ser exibido              |
| `mask`  | `string` | `''`    | Mascara para formatacao do valor |

**Imports internos:** `NgxMaskDirective`, `NgxMaskPipe`

---

### `tgt-select`

Dropdown customizado (modal) com suporte a `FormControl` e eventos de mudanca.

```html
<tgt-select label="Selecione" [options]="[{ label: 'Opcao 1', value: 1 }, { label: 'Opcao 2', value: 2 }]" [control]="meuForm.get('opcao')" size="middle" [error]="false" [disabled]="false" [border]="true" [background]="''" [borderRadios]="false" icon="arrow_drop_down" (changeValue)="onValueChange($event)" (changeOption)="onOptionChange($event)"> </tgt-select>
```

| Input                 | Tipo                    | Default                    | Descricao           |
| --------------------- | ----------------------- | -------------------------- | ------------------- |
| `label`               | `string`                | `''`                       | Label exibido       |
| `options`             | `OptionSelect[]`        | `[]`                       | Lista de opcoes     |
| `control`             | `FormControl`           | `new FormControl()`        | Controle reativo    |
| `icon`                | `string`                | `'arrow_drop_down'`        | Icine do select     |
| `size`                | `'small'` \| `'middle'` | `'middle'`                 | Tamanho             |
| `border`              | `boolean`               | `true`                     | Se exibe borda      |
| `background`          | `string`                | `''`                       | Cor de fundo        |
| `borderRadios`        | `boolean`               | `false`                    | Bordas arredondadas |
| `error`               | `boolean`               | `false`                    | Estado de erro      |
| `disabled`            | `boolean`               | `false`                    | Desabilita o select |
| `valueOptionSelected` | `any`                   | `{ label: '', value: '' }` | Opcao selecionada   |

| Output         | Tipo                         | Descricao                        |
| -------------- | ---------------------------- | -------------------------------- |
| `changeValue`  | `EventEmitter<any>`          | Emite o valor do control         |
| `changeOption` | `EventEmitter<OptionSelect>` | Emite o objeto completo da opcao |

**Interface:**

```ts
interface OptionSelect {
  label: string;
  value: any;
}
```

---

### `tgt-select-color`

Extensao do `tgt-select` com cores predefinidas.

```html
<tgt-select-color [control]="meuForm.get('cor')" label="Cor" (changeValue)="onColorChange($event)"> </tgt-select-color>
```

| Input                 | Tipo                    | Default                              | Descricao           |
| --------------------- | ----------------------- | ------------------------------------ | ------------------- |
| `label`               | `string`                | `''`                                 | Label               |
| `options`             | `OptionSelect[]`        | `[]`                                 | Opcoes customizadas |
| `valueOptionSelected` | `OptionSelect`          | `{ label: 'Verde', value: 'green' }` | Opcao padrao        |
| `control`             | `FormControl`           | `new FormControl()`                  | Controle reativo    |
| `icon`                | `string`                | `'arrow_drop_down'`                  | Icine               |
| `size`                | `'small'` \| `'middle'` | `'middle'`                           | Tamanho             |
| `border`              | `boolean`               | `true`                               | Borda               |
| `background`          | `string`                | `''`                                 | Fundo               |
| `borderRadios`        | `boolean`               | `false`                              | Bordas arredondadas |
| `error`               | `boolean`               | `false`                              | Estado de erro      |

| Output         | Tipo                         | Descricao                 |
| -------------- | ---------------------------- | ------------------------- |
| `changeValue`  | `EventEmitter<any>`          | Emite o valor selecionado |
| `changeOption` | `EventEmitter<OptionSelect>` | Emite a opcao completa    |

**Cores disponiveis:** Verde, Vermelho, Azul, Amarelo, Rosa, Roxo, Laranja

---

### `button-select`

Select em formato de botao dropdown (similar ao `tgt-select` mas renderizado como botao).

```html
<button-select label="Filtrar" [options]="[{ label: 'Ativo', value: 'ativo' }]" [control]="meuForm.get('filtro')" (changeValue)="onFilterChange($event)"> </button-select>
```

| Input                 | Tipo                    | Default                    | Descricao         |
| --------------------- | ----------------------- | -------------------------- | ----------------- |
| `label`               | `string`                | `''`                       | Label do botao    |
| `options`             | `OptionSelect[]`        | `[]`                       | Lista de opcoes   |
| `control`             | `FormControl`           | `new FormControl()`        | Controle reativo  |
| `icon`                | `string`                | `'arrow_drop_down'`        | Icine             |
| `size`                | `'small'` \| `'middle'` | `'middle'`                 | Tamanho           |
| `border`              | `boolean`               | `true`                     | Borda             |
| `valueOptionSelected` | `OptionSelect`          | `{ label: '', value: '' }` | Opcao selecionada |

| Output        | Tipo                | Descricao                |
| ------------- | ------------------- | ------------------------ |
| `changeValue` | `EventEmitter<any>` | Emite o valor do control |

---

### `tgt-checkbox`

Checkbox com `FormControl` e two-way binding.

```html
<tgt-checkbox [(checked)]="marcado" [control]="meuForm.get('aceite')"> </tgt-checkbox>
```

| Input     | Tipo          | Default | Descricao          |
| --------- | ------------- | ------- | ------------------ |
| `checked` | `boolean`     | `false` | Estado do checkbox |
| `control` | `FormControl` |         | Controle reativo   |

| Output          | Tipo                    | Descricao                  |
| --------------- | ----------------------- | -------------------------- |
| `checkedChange` | `EventEmitter<boolean>` | Emite quando muda o estado |

---

### `tgt-checkbox-modal`

Checkbox com dropdown modal para multiplos selecoes (para materias).

```html
<tgt-checkbox-modal label="Selecione Materias" [options]="[{ label: 'Matematica', value: 1 }]" [control]="meuForm.get('materia')" (changeOption)="onMateriaChange($event)"> </tgt-checkbox-modal>
```

| Input                 | Tipo                    | Default                    | Descricao           |
| --------------------- | ----------------------- | -------------------------- | ------------------- |
| `label`               | `string`                | `''`                       | Label               |
| `options`             | `materiasSelect[]`      | `[]`                       | Lista de materias   |
| `control`             | `FormControl`           | `new FormControl()`        | Controle            |
| `icon`                | `string`                | `'arrow_drop_down'`        | Icine               |
| `size`                | `'small'` \| `'middle'` | `'middle'`                 | Tamanho             |
| `border`              | `boolean`               | `true`                     | Borda               |
| `background`          | `string`                | `''`                       | Fundo               |
| `borderRadios`        | `boolean`               | `false`                    | Bordas arredondadas |
| `error`               | `boolean`               | `false`                    | Estado de erro      |
| `disabled`            | `boolean`               | `false`                    | Desabilita          |
| `valueOptionSelected` | `any`                   | `{ label: '', value: '' }` | Opcao selecionada   |

| Output         | Tipo                           | Descricao        |
| -------------- | ------------------------------ | ---------------- |
| `changeValue`  | `EventEmitter<any>`            | Valor do control |
| `changeOption` | `EventEmitter<materiasSelect>` | Opcao completa   |

---

### `tgt-radio`

Radio button ligado a `FormControl`.

```html
<tgt-radio [control]="meuForm.get('tipo')" [value]="'fisica'" (valueChange)="onTipoChange($event)"> </tgt-radio>
```

| Input     | Tipo          | Default             | Descricao         |
| --------- | ------------- | ------------------- | ----------------- |
| `control` | `FormControl` | `new FormControl()` | Controle reativo  |
| `value`   | `any`         |                     | Valor deste radio |

| Output        | Tipo                | Descricao                   |
| ------------- | ------------------- | --------------------------- |
| `valueChange` | `EventEmitter<any>` | Emite quando valor coincide |

**Imports internos:** `ReactiveFormsModule`

---

### `tgt-toggle`

Toggle switch (on/off) com icone e label opcionais, plus tooltip.

```html
<tgt-toggle [control]="meuForm.get('ativo')" [isChecked]="false" [disabled]="false" icon="check" label="Ativo" (changeToggle)="onToggle($event)"> </tgt-toggle>
```

| Input       | Tipo          | Default | Descricao           |
| ----------- | ------------- | ------- | ------------------- |
| `control`   | `FormControl` |         | Controle reativo    |
| `isChecked` | `boolean`     | `false` | Estado inicial      |
| `disabled`  | `boolean`     |         | Desabilita o toggle |
| `icon`      | `string`      | `''`    | Icine exibido       |
| `label`     | `string`      | `''`    | Label ao lado       |

| Output         | Tipo                | Descricao         |
| -------------- | ------------------- | ----------------- |
| `changeToggle` | `EventEmitter<any>` | Emite novo estado |

**Imports internos:** `ReactiveFormsModule`, `FormsModule`, `TooltipDirective`

---

### `tgt-textarea`

Area de texto com suporte a mascaras e validacao visual.

```html
<tgt-textarea [control]="meuForm.get('observacao')" label="Observacao" placeholder="Escreva..." [linhas]="5" [readonly]="false" [error]="false"> </tgt-textarea>
```

| Input         | Tipo          | Default             | Descricao        |
| ------------- | ------------- | ------------------- | ---------------- |
| `label`       | `string`      | `''`                | Label            |
| `control`     | `FormControl` | `new FormControl()` | Controle reativo |
| `placeholder` | `string`      | `''`                | Placeholder      |
| `readonly`    | `boolean`     | `false`             | Somente leitura  |
| `linhas`      | `number`      | `10`                | Numero de linhas |
| `error`       | `boolean`     | `false`             | Estado de erro   |

**Imports internos:** `NgxMaskDirective`, `ReactiveFormsModule`, `NgClass`

---

### `tgt-button`

Botao com variante de estilo, icone, cores e estados.

```html
<tgt-button [fieldButton]="'field'" [color]="'primary'" [size]="'middle'" [disabled]="false" [border]="true" icon="save" [iconPosition]="'left'" [type]="'submit'"> Salvar </tgt-button>
```

| Input          | Tipo                                                                                 | Default     | Descricao             |
| -------------- | ------------------------------------------------------------------------------------ | ----------- | --------------------- |
| `icon`         | `string`                                                                             |             | Nome do Material Icon |
| `iconPosition` | `'left'` \| `'right'`                                                                | `'left'`    | Posicao do icone      |
| `fieldButton`  | `'outline'` \| `'field'`                                                             | `'field'`   | Estilo do botao       |
| `color`        | `'primary'` \| `'secundary'` \| `'warning'` \| `'success'` \| `'error'` \| `'stage'` | `'primary'` | Cor do botao          |
| `disabled`     | `boolean`                                                                            | `false`     | Desabilita            |
| `border`       | `boolean`                                                                            | `true`      | Exibe borda (outline) |
| `size`         | `'small'` \| `'middle'`                                                              | `'middle'`  | Tamanho               |
| `type`         | `'submit'` \| `'button'`                                                             | `'button'`  | Tipo HTML do botao    |

**Cores:**

- `primary`: `#00E554`
- `secundary`: `#D5E8CF`
- `error`: `#EE0D43`

---

### `tgt-avaliacao-stars`

Componente de avaliacao por estrelas vinculado a `FormControl`.

```html
<tgt-avaliacao-stars [control]="meuForm.get('avaliacao')"> </tgt-avaliacao-stars>
```

| Input     | Tipo          | Default             | Descricao      |
| --------- | ------------- | ------------------- | -------------- |
| `control` | `FormControl` | `new FormControl()` | Nota/avaliacao |

**Imports internos:** `ReactiveFormsModule`

---

### `tgt-registrar-tempo`

Seletor de tempo (horas e minutos) com lista rolavel.

```html
<tgt-registrar-tempo [horasInput]="'02'" [minutosInput]="'30'" (tempoSelecionado)="onTempoChange($event)"> </tgt-registrar-tempo>
```

| Input          | Tipo     | Default | Descricao              |
| -------------- | -------- | ------- | ---------------------- |
| `horasInput`   | `string` | `'00'`  | Hora pre-selecionada   |
| `minutosInput` | `string` | `'00'`  | Minuto pre-selecionado |

| Output             | Tipo                   | Descricao         |
| ------------------ | ---------------------- | ----------------- |
| `tempoSelecionado` | `EventEmitter<string>` | Retorna `"HH:mm"` |

**Imports internos:** `CommonModule`, `ReactiveFormsModule`, `NgClass`

---

## Componentes de Layout

### `tgt-modal`

Container de modal controlado via `ModalService`.

```html
<tgt-modal [openOrClose]="true" [witdhModal]="'500px'">
  <!-- conteudo -->
</tgt-modal>
```

| Input         | Tipo      | Default | Descricao        |
| ------------- | --------- | ------- | ---------------- |
| `openOrClose` | `boolean` | `true`  | Abre/fecha modal |
| `witdhModal`  | `string`  | `''`    | Largura custom   |

**Standalone.** Usa `ModalService` para controle.

---

### `sidebar`

Painel lateral (sidebar) para conteudo extra.

```html
<sidebar [title]="'Detalhes'">
  <!-- conteudo -->
</sidebar>
```

| Input   | Tipo     | Default | Descricao         |
| ------- | -------- | ------- | ----------------- |
| `title` | `string` | `''`    | Titulo do sidebar |

**Imports internos:** `NgClass`
**Servico:** `SidebarService` — controla abertura/fechamento via overlay.

---

### `tgt-divider`

Linha divisoria simples, sem inputs.

```html
<tgt-divider></tgt-divider>
```

**Standalone.** Nenhum input ou output.

---

## Componentes de Feedback e Status

### `ToastComponent` + `ToastService`

Toast de notificacoes temporarias (5s auto-close).

**Uso via servico:**

```ts
constructor(private toast: ToastService) {}

this.toast.success('Salvo com sucesso!');
this.toast.error('Erro ao salvar.');
this.toast.warning('Aviso importante.');
this.toast.info('Informacao nova.');

// Ou diretamente:
this.toast.notify({ message: 'Mensagem', type: 'SUCCESS' });
```

| Tipo      | Cor       | Icine          |
| --------- | --------- | -------------- |
| `SUCCESS` | `#59E98E` | `check_circle` |
| `ERROR`   | `#F57F8D` | `cancel`       |
| `WARNING` | `#FE9E59` | `warning`      |
| `INFO`    | `#5BBDF1` | `info`         |

**Toast interface:**

```ts
interface Toast {
  message: string;
  type: "SUCCESS" | "ERROR" | "WARNING" | "INFO";
}
```

**Dependencia:** `@angular/cdk/overlay`

---

### `notification`

Componente de notificacao com sidebar.

```html
<notification [title]="'Notificacoes'"> </notification>
```

| Input   | Tipo     | Default | Descricao        |
| ------- | -------- | ------- | ---------------- |
| `title` | `string` | `''`    | Titulo do painel |

---

### `app-circle-status` e `status-circle`

Indicadores visuais circulares (verde/vermelho).

```html
<app-circle-status></app-circle-status> <tgt-status-circle [status]="true"></tgt-status-circle>
```

| Input    | Tipo      | Descricao                          |
| -------- | --------- | ---------------------------------- |
| `status` | `boolean` | `true` = verde, `false` = vermelho |

**Status enum:**

```ts
enum Status {
  AGENDADO = "AGENDADO",
  CANCELADO = "CANCELADO",
  PENDENTE = "PENDENTE",
}
```

---

### `tgt-chips`

Chip/tag clicavel para filtros.

```html
<tgt-chips [label]="'Ativo'" [select]="true" (chipClicked)="onChipClick($event)"> </tgt-chips>
```

| Input    | Tipo      | Descricao           |
| -------- | --------- | ------------------- |
| `label`  | `any`     | Texto do chip       |
| `select` | `boolean` | Se esta selecionado |

| Output        | Tipo                | Descricao             |
| ------------- | ------------------- | --------------------- |
| `chipClicked` | `EventEmitter<any>` | Emite label ao clicar |

---

### `chips-selects`

Chip avancado com edicao inline, cores e controle.

```html
<chips-selects [label]="'Tag'" [color]="'primary'" [mode]="'outline'" [edit]="true" [control]="meuForm.get('tag')" [_clicked]="false" (clicked)="onChipClick($event)" (editado)="onChipEdit($event)"> </chips-selects>
```

| Input      | Tipo                                                                              | Default     | Descricao          |
| ---------- | --------------------------------------------------------------------------------- | ----------- | ------------------ |
| `label`    | `string`                                                                          | `''`        | Texto do chip      |
| `color`    | `'primary'` \| `'warning'` \| `'success'` \| `'error'` \| `'info'` \| `'default'` | `'default'` | Cor                |
| `_clicked` | `boolean`                                                                         | `false`     | Estado selecionado |
| `edit`     | `boolean`                                                                         | `false`     | Permite edicao     |
| `control`  | `FormControl`                                                                     |             | Controle reativo   |
| `mode`     | `'outline'` \| `'default'`                                                        | `'default'` | Modo visual        |

| Output    | Tipo                | Descricao                          |
| --------- | ------------------- | ---------------------------------- |
| `clicked` | `EventEmitter<any>` | Emite ao clicar                    |
| `editado` | `EventEmitter<any>` | Emite `{ control, label }` editado |

**Imports internos:** `TooltipDirective`, `ReactiveFormsModule`

---

### `LoaderService`

Servico singleton de loading global via `Subject`.

```ts
constructor(private loader: LoaderService) {}

// Uso simples:
this.loader.show();
this.api.get('/dados').subscribe(() => this.loader.hide());

// Automatico com finalize:
this.loader.executeWithLoader(this.api.get('/dados')).subscribe(res => {
  // loading foi escondido automaticamente
});

// Vinculado a um Subject proprio:
this.loader.show(meuLoadingSubject);
this.loader.hide(meuLoadingSubject);
```

| Metodo                | Parametros                                   | Retorno                          |
| --------------------- | -------------------------------------------- | -------------------------------- |
| `show()`              | `loadingSubject?: Subject<boolean>`          | void                             |
| `hide()`              | `loadingSubject?: Subject<boolean>`          | void                             |
| `executeWithLoader()` | `observable: Observable<T>, loadingSubject?` | `Observable<T>` com `finalize()` |

**Propriedade:** `isLoading: Subject<boolean>` — subscribe para exibir loader visual

---

## Componentes de Navegacao

### `menu` + `MenuService`

Menu lateral principal. O `MenuService` gerencia os itens baseado na permissao do usuario.

**Interfaces:**

```ts
interface Menu {
  icon: string; // Material Icon name
  label: string;
  route: string;
  checked: boolean; // item ativo
}
```

**MenuService:**

```ts
constructor(private menu: MenuService) {}

// Menu e gerado automaticamente pelo updateMenu() baseado no role
this.menu.updateMenu(); // gera itens por ROLE

// Observaveis:
this.menu._menu.subscribe(menu => /* Menu[] */);
this.menu.loading.subscribe(loading => /* boolean */);
this.menu.setMenu(menuItems); // substitui menu inteiro
this.menu.setSelected(menuItem); // @deprecated
```

**Roles e menus gerados:**

| Role               | Menu Items                                                                                                                                                                                               |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ROLE_ADMIN`       | Inicio, Dashboard, Escolas, Turmas, Colaboradores, Alunos, Agenda, Cursos, Materias, Plano de Aula, Grade Horaria, Relatorios, Rastreamento, Gestao de Obras, Merenda, Chat, Pesquisas, Central, Suporte |
| `ROLE_DIRETOR`     | Inicio, Escolas, Materias, Cursos, Colaboradores, Alunos, Turmas, Agenda, Grade Horaria, Relatorios                                                                                                      |
| `ROLE_SECRETARIO`  | Inicio, Turmas, Alunos, Cursos, Materias, Grade Horaria, Relatorios, Agenda                                                                                                                              |
| `ROLE_PROFESSOR`   | Inicio, Turmas, Alunos                                                                                                                                                                                   |
| `ROLE_RESPONSAVEL` | Notas, Frequencia, Observacoes, Agenda, Dados do Aluno, Ficha Medica, Historico, Documentos                                                                                                              |

**MenuComponent imports:** `CommonModule`, `RouterLink`, `TooltipDirective`, `RouterModule`

### `navbar`

Barra de topo com perfil, notificacoes, menu dropdown, trocar perfil, logout.

```html
<navbar></navbar>
```

- Busca usuario logado e perfil (escola + permissao)
- Gerencia notificacoes nao lidas
- Integra com `SidebarService` para painel lateral de notificacoes
- Suporte a React Native WebView (escuta mensagens do tipo `NOTIFICATION`)

**Imports internos:** `ButtonComponent`, `CommonModule`, `PerfilComponent`, `RolesDirective`, `RoleNamePipe`

### `app-tabs`

Navegacao por abas.

```html
<app-tabs [tabs]="[{ icon: 'home', label: 'Inicio', value: 'inicio', selected: true }]" [border]="true" [darkMode]="false" [width]="false" (change)="onTabChange($event)"> </app-tabs>
```

| Input      | Tipo      | Default | Descricao         |
| ---------- | --------- | ------- | ----------------- |
| `tabs`     | `Tab[]`   | `[]`    | Lista de abas     |
| `border`   | `boolean` | `true`  | Exibe borda       |
| `darkMode` | `boolean` | `false` | Modo escuro       |
| `width`    | `boolean` | `false` | Largura expandida |

| Output   | Tipo                | Descricao                  |
| -------- | ------------------- | -------------------------- |
| `change` | `EventEmitter<any>` | Emite `value` da aba ativa |

```ts
interface Tab {
  icon: string;
  label: string;
  value: string;
  selected: boolean;
}
```

---

## Componentes de Dados e Visualizacao

### `tgt-table`

Tabela simples com headers dinamicos.

```html
<tgt-table [headers]="['Nome', 'Idade', 'Cidade']">
  <!-- corpo da tabela via ng-content -->
</tgt-table>
```

| Input     | Tipo       | Default | Descricao         |
| --------- | ---------- | ------- | ----------------- |
| `headers` | `string[]` | `[]`    | Colunas da tabela |

---

### `lancar-notas`

Grid editavel com navegacao por setas (tipo spreadsheet).

> ⚠️ Contem dados de exemplo hardcoded — adaptar para uso real.

```html
<lancar-notas></lancar-notas>
```

- Headers: `['Nome', 'Idade', 'Cidade']` (customizavel)
- Suporte a teclado (`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`)
- Edicao inline de celulas via `<input>`

---

### `grid-editable`

Grid de dados editavel com colunas dinamicas (input, select, date).

```html
<grid-editable [labelButton]="'+ Adicionar Coluna'"></grid-editable>
```

- Possui grupo fixo `nameGroup` (nomes)
- Colunas dinamicas `personal[]` — tipos: `text`, `date`, `select`, `number`, `select_and_date`
- Abre modal `NewColumnComponent` para novas colunas

**Interfaces:**

```ts
interface GridEditableData {
  nameGroup: NameGroup; // { Label: string; value: { nome: FormControl }[] }
  personal: PersonalField[]; // colunas dinamicas
}

interface PersonalField {
  column: ColumnGrid;
  typeInput: string;
  optionSelect: OptionSelect[];
  value: (string | number)[];
}

interface ColumnGrid {
  typeLabel: "text" | "select" | "input" | "select_and_date";
  label: string;
  controlInput: FormControl;
  ControlSelect: FormControl;
  optionSelect: OptionSelect[];
}
```

---

### `tgt-list`

Container de lista com loader integrado.

```html
<tgt-list [overflow]="true">
  <header-list>
    <header-col>Titulo</header-col>
  </header-list>
  <item-list>
    <item-data>Valor</item-data>
  </item-list>
</tgt-list>
```

| Input      | Tipo     | Default | Descricao         |
| ---------- | -------- | ------- | ----------------- |
| `overflow` | `signal` | `true`  | Controla overflow |

**Sub-componentes:** `HeaderListComponent`, `HeaderColComponent`, `ItemListComponent`, `ItemDataComponent`

**Imports internos:** `AsyncPipe` (para `LoaderService.isLoading`)

---

### `tgt-paginator`

Paginacao simples com navegacao completa.

```html
<tgt-paginator [totalItems]="100" [pageSize]="10" [currentPage]="1" (changePage)="onPageChange($event)"> </tgt-paginator>
```

| Input         | Tipo     | Default | Descricao        |
| ------------- | -------- | ------- | ---------------- |
| `totalItems`  | `number` |         | Total de itens   |
| `pageSize`    | `number` |         | Itens por pagina |
| `currentPage` | `number` | `1`     | Pagina atual     |

| Output       | Tipo                   | Descricao                   |
| ------------ | ---------------------- | --------------------------- |
| `changePage` | `EventEmitter<number>` | Emite numero da nova pagina |

**Metodos publicos:** `changePageNext()`, `changePageBack()`, `changeInitialPage()`, `changeLastPage()`

---

### `tgt-stepper`

Stepper visual com passos ativos/inativos.

```html
<tgt-stepper
  [steps]="[
    { label: 'Passo 1', value: 1, active: true },
    { label: 'Passo 2', value: 2, active: false }
  ]"
  (emitStep)="onStep($event)"
>
</tgt-stepper>
```

| Input   | Tipo      | Default | Descricao       |
| ------- | --------- | ------- | --------------- |
| `steps` | `steps[]` | `[]`    | Lista de passos |

| Output     | Tipo                  | Descricao             |
| ---------- | --------------------- | --------------------- |
| `emitStep` | `EventEmitter<steps>` | Emite passo ao clicar |

```ts
interface steps {
  label: string;
  value: any;
  active: boolean;
}
```

---

### `app-calendar`

Calendario integrado com FullCalendar.

```html
<app-calendar></app-calendar>
```

- Plugins: `dayGrid`, `interaction`
- Locale: `pt-BR`
- Integrado com `AgendaService`, `ModalService`, `LoaderService`, `ToastService`
- Click no dia: abre modal de criacao de evento
- Click no evento: abre modal de edicao
- Cores por categoria: Comunicados (`#BAF0B6`), Atividades Academicas (`#FFE6B3`), Evento Especial (`#FFB3B3`), etc.
- Restricao por role: Responsaveis nao podem criar/editar eventos

**Import:** `FullCalendarModule`

---

### `tgt-credit-card`

Formulario visual de cartao de credito.

```html
<tgt-credit-card [group]="cardForm"> </tgt-credit-card>
```

| Input   | Tipo        | Default                                                                     | Descricao            |
| ------- | ----------- | --------------------------------------------------------------------------- | -------------------- |
| `group` | `FormGroup` | FormGroup com `cardNumber`, `cardName`, `cardCvv`, `cardMouth`, `empresaId` | Formulario do cartao |

**Imports internos:** `NgClass`, `ReactiveFormsModule`, `FormsModule`, `CardNumberPipe`, `MouthCardPipe`

---

### `tgt-credit-card-view`

Visualizacao de cartao de credito (somente leitura).

```html
<tgt-credit-card-view
  [cartao]="{
  cardNumber: '5445821178451234',
  cardName: 'Nome do Portador',
  cardCvv: '306',
  cardMouth: '20/10/2025',
  empresaId: 10
}"
>
</tgt-credit-card-view>
```

| Input    | Tipo     | Descricao       |
| -------- | -------- | --------------- |
| `cartao` | `Cartao` | Dados do cartao |

**Imports internos:** `CardNumberPipe`, `MouthCardPipe`

---

### `tgt-perfil`

Avatar com iniciais do nome do usuario.

```html
<tgt-perfil [nome]="'Gabriel Silva'" [size]="'middle'" [border]="'true'" [icon]="false"> </tgt-perfil>
```

| Input    | Tipo                    | Default    | Descricao         |
| -------- | ----------------------- | ---------- | ----------------- |
| `nome`   | `string`                | `''`       | Nome completo     |
| `size`   | `'middle'` \| `'small'` | `'middle'` | Tamanho do avatar |
| `border` | `'true'` \| `'none'`    | `'true'`   | Se tem borda      |
| `icon`   | `boolean`               | `false`    | Exibe icone       |

---

### `tgt-historico-usuario`

Timeline de historico do usuario com opcao "mostrar mais".

```html
<tgt-historico-usuario></tgt-historico-usuario>
```

**Imports internos:** `ButtonComponent`, `DividerComponent`

---

### `app-solicitacao-aprovacao`

Painel de solicitacao com historico e textarea.

```html
<app-solicitacao-aprovacao></app-solicitacao-aprovacao>
```

**Imports internos:** `HistoricoUsuarioComponent`, `TextareaComponent`, `SidebarComponent`

---

## Servicos

### `TokenService`

Validacao de token JWT e protecao de rotas.

```ts
const isValid = await tokenService.isLogin(); // retorna boolean, redireciona para /login se invalido
```

**Dependencias:** `JwtServiceService`, `MenuService`, `StorageServiceService`

---

### `JwtServiceService`

Validacao de token JWT (decoding, expiracao).

---

### `UserService`

Servico principal de usuarios.

```ts
constructor(private user: UserService) {}

// Propriedades reativas:
this.user.usuario.subscribe(u => /* User */);
this.user.permissao.subscribe(p => /* permissaoBehavior */);
this.user.escola.subscribe(e => /* escolaBehavior */);

// Getters:
const user = this.user.user;
const role = this.user.role; // RoleEnum
const escola = this.user.escolaSelecionada;

// Metodos:
this.user.buscarUserPorId();                  // Observable<User>
this.user.buscarUser(documentId);             // Observable<SingleResponse<userLogin>>
this.user.editarUser(body);                   // Observable<any>
this.user.salvarUsuario(body);                // Observable<any>
this.user.registerUsuario(body);              // Observable<any>
this.user.alterarSenha(body);                 // Observable<any>
this.user.listarUsuariosPorRole(idRole);      // Observable<PaginacaoResponse>
this.user.inviteUsuario(convite);              // Observable<any>
```

**Conversores:**

- `convertNumberToPermissao(role: number)` → `PermissaoEnum`
- `convertNumberToRole(role: number)` → `RoleEnum`

---

### `StorageServiceService`

Persistencia de estado em `sessionStorage`.

```ts
this.storageService.salvarEscolaSeNaoExistir(escola);
this.storageService.salvarPermissaoSeNaoExistir(permissao);
this.storageService.salvarAlunoSeNaoExistir(aluno);

const escola = this.storageService.obterEscola();
const permissao = this.storageService.obterPermissao();
const aluno = this.storageService.obterAluno();

this.storageService.limpar(); // remove tudo
```

**Chaves de storage:**

- `escolaSelecionada` → `escolaBehavior`
- `permissaoSelecionada` → `permissaoBehavior`
- `alunoSelecionado` → `alunoSelecionado`

---

### `ModalService`

Abre modais dinamicos via CDK Overlay.

```ts
this.modal.open(AnyComponent);
this.modal.openWithData(NewEventComponent, { date: "2026-04-05" });
this.modal.close();
this.modal.close(dataToReturn);

// Com retorno de dados:
const ref = this.modal.openWithData(SomeComponent, data);
ref.closed.subscribe((result) => {
  /* dados retornados */
});
```

**Metodos:**
| Metodo | Parametros | Retorno |
|------------------|-----------------------------------------------------|------------------------------------------|
| `open()` | `component: any` | `{ ref: ComponentRef, afterClosed: Subject }` |
| `openWithData()` | `component: Type<T>, data?: any` | `{ ref: ComponentRef<T>, closed: Subject }` |
| `close()` | `data?: any` | void |

**Dependencia:** `@angular/cdk/overlay`, `@angular/cdk/portal`

---

### `SidebarService`

Abre paineis laterais (side panels) via CDK Overlay.

```ts
const ref = this.sidebarService.openSide(SideNotificationComponent);
this.sidebarService.openSideWithData(SideDetail, { id: 1 });
this.sidebarService.closeSide(resultData);

ref.afterClosed.subscribe((data) => {
  /* retorno */
});
```

---

### `ToastService`

Notificacoes toast via CDK Overlay.

```ts
this.toast.success("Mensagem");
this.toast.error("Mensagem");
this.toast.warning("Mensagem");
this.toast.info("Mensagem");
this.toast.notify({ message: "Mensagem", type: "SUCCESS" });
```

**Tempo de exibicao:** 5 segundos (auto-close)

---

### `CepService`

Busca endereco via API ViaCEP.

```ts
this.cep.retrieveCepInfo("01001000").subscribe((address) => {
  // { cep, logradouro, bairro, cidade, uf, ... }
});
```

```ts
interface Address {
  bairro: string;
  cep: string;
  complemento: string;
  ddd: string;
  estado: string;
  localidade: string;
  logradouro: string;
  uf: string;
  // mais campos...
}
```

---

### `FilesService`

Upload/download de arquivos.

```ts
// Upload:
this.files.uploadFile(file, entityId, "aluno", "foto", "escola-1").subscribe((response) => {});

// Baixar:
this.files.buscarAquivoPorId(fileId).subscribe((blob) => {
  // blob do arquivo
});

// Deletar:
this.files.deletarArquivoPorId(fileId).subscribe();
```

| Metodo                  | Parametros                                   | Retorno                      |
| ----------------------- | -------------------------------------------- | ---------------------------- |
| `uploadFile()`          | `file, entityId, contentType, field, folder` | `Observable<UploadResponse>` |
| `buscarAquivoPorId()`   | `id: number`                                 | `Observable<Blob>`           |
| `deletarArquivoPorId()` | `id: number`                                 | `Observable<void>`           |

---

### `PdfService`

Geracao de PDF a partir de HTML.

```ts
this.pdfService.gerarPDF(htmlContent, "relatorio-2026", "p"); // 'p' = portrait, 'l' = landscape
```

| Parametro     | Tipo           | Descricao                          |
| ------------- | -------------- | ---------------------------------- |
| `htmlContent` | `string`       | Conteudo HTML para renderizar      |
| `filename`    | `string`       | Nome do arquivo PDF (sem extensao) |
| `position`    | `'p'` \| `'l'` | Orientacao (portrait/landscape)    |

**Dependencias:** `html2canvas`, `jsPDF`

---

### `RoleService`

Listagem de perfis/permissoes.

```ts
this.roleService.listarRoles().subscribe((roles) => {});
this.roleService.listarPermissaos().subscribe((permissaos) => {});
```

---

### `NotificationService` (`services/notification/`)

Gerenciamento de notificacoes do usuario.

```ts
// Listar:
this.notification.listAll().subscribe((notifs) => {});
this.notification.listNotificationsPaged(page, pageSize).subscribe((page) => {});

// Marcar:
this.notification.markAsRead(documentId).subscribe();
this.notification.markManyAsRead(ids).subscribe();
this.notification.markAllAsRead().subscribe();

// Contador:
this.notification.getUnreadCount().subscribe((count) => {});
this.notification.updateUnreadCount(count);

// SSE:
this.notification.listenNewNotifications(); // Server-Sent Events
```

---

### `ResponsavelAlunoService`

Vinculo responsavel-aluno.

```ts
this.responsavel.salvarResponsavelAluno(body).subscribe((response) => {});
```

---

### `authInterceptor`

Interceptador HTTP que adiciona `Authorization: Bearer` nos requests.

- Pula URLs contendo `/auth/local`
- Se token expirado: remove e redireciona para `/login`

---

### `StorageService` (`storage/`)

- `StorageServiceService` — `sessionStorage` para escola, permissao, aluno
- `StorageListenerService` — listener de changes no storage

---

## Pipes

| Pipe              | Nome no template | Entrada                   | Saida                       | Exemplo                                                          |
| ----------------- | ---------------- | ------------------------- | --------------------------- | ---------------------------------------------------------------- |
| `CepPipe`         | `cep`            | `string` (CEP numerico)   | `string` `XX.XXX-XXX`       | `{{ '01001000' \| cep }}` → `01.001-000`                         |
| `CpfCnpjPipe`     | `cpfCnpj`        | `string` (CPF ou CNPJ)    | `string` formatada          | `{{ '12345678900' \| cpfCnpj }}` → `123.456.789-00`              |
| `PhoneFormatPipe` | `phoneFormat`    | `string` \| `number`      | `string` `(XX) X XXXX-XXXX` | `{{ '11999999999' \| phoneFormat }}` → `(11) 9 9999-9999`        |
| `HorasPipe`       | `horas`          | `string` (`HH:mm`)        | `string` `HHH:MM`           | `{{ '08:30:00.000' \| horas }}` → `08H:30M`                      |
| `CardNumberPipe`  | `cardNumber`     | `string`                  | `string` em grupos de 4     | `{{ '1234567812345678' \| cardNumber }}` → `1234 5678 1234 5678` |
| `MouthCardPipe`   | `mouthCard`      | `string` (4 digitos YYMM) | `string` `YY/MM`            | `{{ '0635' \| mouthCard }}` → `06/35`                            |
| `RoleNamePipe`    | `roleName`       | `number` (role ID)        | `string` nome da role       | `{{ 4 \| roleName }}` → `ADMIN`                                  |

**Todos os pipes sao `standalone: true`.**

---

## Diretivas

### `appTooltip`

Tooltip dinamica posicionada.

```html
<button [appTooltip]="'Clique para salvar'" [tooltipPosition]="'top'">Salvar</button>
```

| Input             | Tipo                                           | Default | Descricao        |
| ----------------- | ---------------------------------------------- | ------- | ---------------- |
| `appTooltip`      | `string`                                       |         | Texto do tooltip |
| `tooltipPosition` | `'top'` \| `'bottom'` \| `'left'` \| `'right'` | `'top'` | Posicionamento   |

**Delay:** 600ms antes de exibir (evita flash)

---

### `roles`

Controle de exibicao por permissao.

```html
<div *roles="['ADMIN', 'DIRETOR']">Conteudo apenas para administradores e diretores</div>
```

| Input   | Tipo       | Descricao                            |
| ------- | ---------- | ------------------------------------ |
| `roles` | `string[]` | Array de roles (sem prefixo `ROLE_`) |

A diretiva adiciona automaticamente o prefixo `ROLE_` e compara com a permissao do usuario logado via `UserService`.

**Standalone.**

---

## Utilitarios

### `masks`

Objeto com mascaras predefinidas para `ngx-mask`.

```ts
import { maskObj } from "../shared/masks/masks";

// maskObj = {
//   cep: '00000-000',
//   cnpj: '00.000.000/0000-00',
//   cpf: '000.000.000-00',
//   phone: '(00) 0 0000-0000',
// }
```

### `device.utils.ts`

```ts
export const isMobile: boolean = /Mobi|Android/i.test(navigator.userAgent);
```

### `params.util.ts`

Utilitario para manipulacao de parametros de query.

---

## Modulos e Interfaces Compartilhados

### Enum de Roles

```ts
enum PermissaoEnum {
  ROLE_DEFAULT = 2,
  ROLE_ADMIN = 4,
  ROLE_DIRETOR = 6,
  ROLE_SECRETARIO = 8,
  ROLE_PROFESSOR = 10,
  ROLE_RESPONSAVEL = 12,
  ROLE_SUPPORT = 14,
}

enum RoleEnum {
  ADMIN = 4,
  DIRETOR = 5,
  SECRETARIO = 6,
  PROFESSOR = 3,
  RESPONSAVEL = 7,
}
```

### Interface `Menu`

```ts
interface Menu {
  icon: string; // Material Icon name
  label: string;
  route: string;
  checked: boolean;
}
```

### Interface `Tab`

```ts
interface Tab {
  icon: string;
  label: string;
  value: string;
  selected: boolean;
}
```

### Interface `Toast`

```ts
interface Toast {
  message: string;
  type: "SUCCESS" | "ERROR" | "WARNING" | "INFO";
}
```

---

## Dependencias Externas

| Pacote                  | Uso                                                                     |
| ----------------------- | ----------------------------------------------------------------------- |
| `@angular/cdk/overlay`  | `ModalService`, `SidebarService`, `ToastService`, `NotificationService` |
| `@angular/cdk/portal`   | Portal de componentes dinamicos                                         |
| `ngx-mask`              | Mascara nos inputs (`tgt-input`, `tgt-input-icon`, etc.)                |
| `@fullcalendar/angular` | `app-calendar`                                                          |
| `html2canvas`           | `PdfService` (renderizacao HTML → canvas)                               |
| `jsPDF`                 | `PdfService` (geracao do PDF)                                           |

---

## Como Reutilizar em Outro Projeto

1. **Copiar pasta `shared/`** para o novo projeto.
2. **Instalar dependencias:**
   ```bash
   npm install @angular/cdk ngx-mask @fullcalendar/angular @fullcalendar/core @fullcalendar/daygrid @fullcalendar/interaction html2canvas jspdf
   ```
3. **Configurar `app.config.ts`:**
   ```ts
   import { provideEnvironmentNgxMask } from 'ngx-mask';
   // em providers:
   provideEnvironmentNgxMask(),
   ```
4. **Remover imports especificos** do projeto escolar (ex: `UserService`, `MenuService`, `AgendaService`, models) e adaptar aos novos servicos.
5. **Adaptar `auth.interceptor`** com sua estrategia de autenticacao.
