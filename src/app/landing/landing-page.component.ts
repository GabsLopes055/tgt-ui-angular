import { Component, OnInit } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

// Formulario
import { ButtonComponent } from '../../private/shared/button/button.component';
import { InputComponent } from '../../private/shared/input/input.component';
import { InputIconComponent } from '../../private/shared/input-icon/input-icon.component';
import { InputPasswordComponent } from '../../private/shared/input-password/input-password.component';
import { InputViewComponent } from '../../private/shared/input-view/input-view.component';
import { TextareaComponent } from '../../private/shared/textarea/textarea.component';
import { SelectComponent } from '../../private/shared/select/select.component';
import { SelectColorComponent } from '../../private/shared/select-color/select-color.component';
import { CheckboxComponent } from '../../private/shared/checkbox/checkbox.component';
import { RadioComponent } from '../../private/shared/radio/radio.component';
import { ToggleComponent } from '../../private/shared/toggle/toggle.component';
import { AvaliacaoStarsComponent } from '../../private/shared/avaliacao-stars/avaliacao-stars.component';
import { RegistrarTempoComponent } from '../../private/shared/registrar-tempo/tgt-registrar-tempo.component';
import { DividerComponent } from '../../private/shared/divider/divider.component';
import { ChipsSelectsComponent } from '../../private/shared/chips-selects/chips-selects.component';

// Feedback
import { ChipsComponent } from '../../private/shared/chips/chips.component';
import { StepperComponent } from '../../private/shared/stepper/stepper.component';
import { PaginatorComponent } from '../../private/shared/paginator/paginator.component';

// Layout / Dados
import { TableComponent } from '../../private/shared/table/table.component';
import { ModalComponent } from '../../private/shared/modal/modal.component';
import { SidebarComponent } from '../../private/shared/sidebar/sidebar.component';
import { ListComponent } from '../../private/shared/list/list.component';
import { HeaderListComponent } from '../../private/shared/list/components/header-list/header-list.component';
import { HeaderColComponent } from '../../private/shared/list/components/header-col/header-col.component';
import { ItemListComponent } from '../../private/shared/list/components/item-list/item-list.component';
import { ItemDataComponent } from '../../private/shared/list/components/item-data/item-data.component';

import { TooltipDirective } from '../../private/shared/directives/tooltip.directive';
import { StatusCircleComponent } from '../../private/shared/status-circle/status-circle.component';

// Layout
import { TabsComponent } from '../../private/shared/tabs/tabs.component';
import { PerfilComponent } from '../../private/shared/perfil/perfil.component';

// Alerts
import { AlertComponent } from '../../private/shared/alert/alert.component';
import { SkeletonComponent } from '../../private/shared/skeleton/skeleton.component';
import { LoaderComponent } from '../../private/shared/loader/loader.component';
import { LoaderService } from '../../private/shared/loader/loader.service';

// Advanced
import { ButtonSelectComponent } from '../../private/shared/button-select/button-select.component';
import { CheckboxModalComponent } from '../../private/shared/checkbox-modal/checkbox-modal.component';
import { HistoricoUsuarioComponent } from '../../private/shared/historico-usuario/historico-usuario.component';
import { NotasComponent } from '../../private/shared/notas/notas.component';
import { SolicitacaoAprovacaoComponent } from '../../private/shared/solicitacao-aprovacao/solicitacao-aprovacao.component';

// Pipes
import { CpfCnpjPipe } from '../../private/shared/pipes/cpfCnpj/cpf-cnpj.pipe';
import { CepPipe } from '../../private/shared/pipes/cep/cep.pipe';
import { HorasPipe } from '../../private/shared/pipes/horas/horas.pipe';
import { debounceTime, distinctUntilChanged, Observable } from 'rxjs';
import { ToastService } from '../../private/shared/toast/toast.service';
import { PhoneFormatPipe } from '../../private/shared/pipes/phone/phone.pipe';
import { CreditCardComponent } from '../../private/shared/credit-card/credit-card.component';
import { CreditCardViewComponent } from '../../private/shared/credit-card-view/credit-card-view.component';

interface TabSection {
  id: string;
  label: string;
  icon: string;
}

interface ShowcaseApiInput {
  name: string;
  type: string;
  default: string;
  description: string;
}

interface ShowcaseApiOutput {
  name: string;
  type: string;
  description: string;
}

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent,
    InputIconComponent,
    InputPasswordComponent,
    InputViewComponent,
    TextareaComponent,
    SelectComponent,
    SelectColorComponent,
    CheckboxComponent,
    RadioComponent,
    ToggleComponent,
    AvaliacaoStarsComponent,
    RegistrarTempoComponent,
    DividerComponent,
    ChipsComponent,
    ChipsSelectsComponent,
    StepperComponent,
    PaginatorComponent,
    TableComponent,
    ModalComponent,
    SidebarComponent,
    ListComponent,
    HeaderListComponent,
    HeaderColComponent,
    ItemListComponent,
    ItemDataComponent,
    StatusCircleComponent,
    TooltipDirective,
    CpfCnpjPipe,
    CepPipe,
    HorasPipe,
    PhoneFormatPipe,
    TabsComponent,
    PerfilComponent,
    CreditCardComponent,
    CreditCardViewComponent,
    ButtonSelectComponent,
    CheckboxModalComponent,
    HistoricoUsuarioComponent,
    NotasComponent,
    SolicitacaoAprovacaoComponent,
    AlertComponent,
    SkeletonComponent,
    LoaderComponent,
  ],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
})
export class LandingPageComponent implements OnInit {
  // Nav tabs
  activeTab = 'advanced';
  tabs: TabSection[] = [
    { id: 'advanced', label: 'Advanced', icon: '⚡' },
    { id: 'alerts', label: 'Alerts', icon: '🔶' },
    { id: 'buttons', label: 'Buttons', icon: '⊞' },
    { id: 'data', label: 'Data', icon: '▦' },
    { id: 'directives', label: 'Directives & Pipes', icon: '⚙' },
    { id: 'feedback', label: 'Feedback', icon: '🔔' },
    { id: 'icons', label: 'Icons', icon: '★' },
    { id: 'inputs', label: 'Inputs', icon: 'Aa' },
    { id: 'layout', label: 'Layout', icon: '▢' },
    { id: 'selection', label: 'Selection', icon: '☰' },
  ];
  camposObrigatoriosDadosCadastrais: boolean = false;
  haveUppercaseAndLowwercase = false;
  contentNumbers = false;
  specialChars = false;
  form = new FormGroup({
    password: new FormControl(null, Validators.required),
  });
  confirmacaoSenha = new FormControl(null);
  campoSenha: boolean = false;
  // ===== FORM CONTROLS =====
  // -- Input demos --
  inputControl = new FormControl('');
  inputControlCep = new FormControl('');
  emailControl = new FormControl('');
  cpfControl = new FormControl('');
  phoneControl = new FormControl('');
  dateControl = new FormControl('');
  inputIconControl = new FormControl('');
  inputIconControl2 = new FormControl('');
  inputIconErrorControl = new FormControl('');
  cpfIconControl = new FormControl('');
  passwordControl = new FormControl('');
  passwordConfirmControl = new FormControl('');
  inputViewValue = '12345678900';
  textareaControl = new FormControl('');
  textareaControlMask = new FormControl('');

  // -- Demo form controls --
  demoFormName = new FormControl('');
  demoFormEmail = new FormControl('');
  demoFormCpf = new FormControl('');
  demoFormBirth = new FormControl('');
  demoFormSearch = new FormControl('');
  demoFormPass = new FormControl('');

  // -- Selection demos --
  selectControl = new FormControl('');
  selectSizeMiddle = new FormControl('');
  selectSizeSmall = new FormControl('');
  selectError = new FormControl('');
  selectDisabled = new FormControl('');
  selectColorControl = new FormControl('');
  changedOptionValue: any = null;
  checkboxControl = new FormControl(false);
  checkbox1 = false;
  checkNotif1 = false;
  checkNotif2 = false;
  checkNotif3 = false;
  radioControl1 = new FormControl('');
  radioControl2 = new FormControl('');
  radioValue1: any = null;
  toggleControl = new FormControl(false);
  toggleControl1 = new FormControl(false);
  toggleControl2 = new FormControl(false);
  toggleControl3 = new FormControl(false);
  toggleControl4 = new FormControl(false);
  toggleChecked1 = false;
  starsControl = new FormControl(0);
  chipsSelectControl = new FormControl('Tag editavel');
  // -- Scenario real --
  prefSubject = new FormControl('');
  prefShift = new FormControl('');
  prefEmail = false;
  prefSms = false;
  prefToggle = new FormControl(false);

  selectOptions = [
    { label: 'Matematica', value: 'mat' },
    { label: 'Portugues', value: 'port' },
    { label: 'Historia', value: 'hist' },
    { label: 'Geografia', value: 'geo' },
    { label: 'Ciencias', value: 'ciencias' },
  ];

  constructor(
    private readonly toast: ToastService,
    private readonly loader: LoaderService,
  ) {}

  // -- Pagination --
  pag1 = 1;
  pag2 = 1;
  pag3 = 1;

  // -- Stepper --
  stepperDemo = [
    { label: 'Cadastro', value: 1, active: true },
    { label: 'Revisao', value: 2, active: false },
    { label: 'Confirmacao', value: 3, active: false },
    { label: 'Concluido', value: 4, active: false },
  ];
  stepperStep1 = [
    { label: 'Cadastro', value: 1, active: true },
    { label: 'Revisao', value: 2, active: false },
    { label: 'Confirmacao', value: 3, active: false },
    { label: 'Concluido', value: 4, active: false },
  ];
  stepperStep2 = [
    { label: 'Cadastro', value: 1, active: true },
    { label: 'Revisao', value: 2, active: true },
    { label: 'Confirmacao', value: 3, active: false },
    { label: 'Concluido', value: 4, active: false },
  ];
  stepperStep3 = [
    { label: 'Cadastro', value: 1, active: true },
    { label: 'Revisao', value: 2, active: true },
    { label: 'Confirmacao', value: 3, active: true },
    { label: 'Concluido', value: 4, active: false },
  ];
  stepperStep4 = [
    { label: 'Cadastro', value: 1, active: true },
    { label: 'Revisao', value: 2, active: true },
    { label: 'Confirmacao', value: 3, active: true },
    { label: 'Concluido', value: 4, active: true },
  ];

  // -- Table headers --
  tableHeaders = ['Nome', 'Email', 'Cidade', 'Status'];
  dataHeaders = ['Nome', 'Email', 'Cidade', 'Status'];
  actionHeaders = ['Materia', 'Professor', 'Alunos', 'Acoes'];

  // -- Toggle --
  toggleChecked = false;

  // -- Modal --
  modalOpen_1 = false;
  modalOpen_2 = false;
  sidebarMenuOpen = false;

  // -- Credit Card demo --
  creditCardGroup = new FormGroup({
    cardNumber: new FormControl('5445821178451234'),
    cardName: new FormControl('Jonathan L M Souza'),
    cardCvv: new FormControl(''),
    cardMouth: new FormControl('0635'),
    empresaId: new FormControl(10),
  });
  creditCardData = {
    cardNumber: '5445821178451234',
    cardName: 'Jonathan L M Souza',
    cardMouth: '0635',
    cardCvv: '306',
  };
  modalWidth = '700px';
  sidebarOpen = false;

  // -- Tabs demos --
  demoTabSelected: string | null = null;
  demoTabs1 = [
    { icon: 'home', label: 'Inicio', value: 'inicio', selected: true },
    {
      icon: 'dashboard',
      label: 'Dashboard',
      value: 'dashboard',
      selected: false,
    },
    { icon: 'settings', label: 'Config', value: 'config', selected: false },
  ];
  demoTabs2 = [
    { icon: 'people', label: 'Usuarios', value: 'users', selected: true },
    { icon: 'group', label: 'Turmas', value: 'classes', selected: false },
    { icon: 'school', label: 'Escolas', value: 'schools', selected: false },
  ];
  demoTabs3 = [
    { icon: 'article', label: 'Relatorios', value: 'reports', selected: true },
    { icon: 'event', label: 'Agenda', value: 'agenda', selected: false },
    {
      icon: 'analytics',
      label: 'Analytics',
      value: 'analytics',
      selected: false,
    },
  ];

  // -- Chips --
  chipSelected = false;
  chipClickedLabel: string | null = null;
  chipsSelectOutlineControl = new FormControl('');
  chipsEditControl = new FormControl('');
  filterChip = new FormControl('');
  filterClicked: string | null = null;

  chipsSelectClicked(label: string) {
    console.log('Chip clicked:', label);
  }

  camposObrigatoriosSenha: boolean = true;

  // -- Helpers --
  selectedValue: any = null;
  changedValue: any = null;

  ngOnInit() {
    this.form.controls.password.valueChanges
      .pipe(debounceTime(400), distinctUntilChanged())
      .subscribe((value) => {
        if (value != null) {
          const containsUppercase = /[A-Z]/.test(value);
          const containsLowercase = /[a-z]/.test(value);
          const containsNumber = /[0-9]/.test(value);
          const containsSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(
            value,
          );
          this.contentNumbers = containsNumber;
          this.specialChars = containsSpecial;
          if (containsUppercase && containsLowercase) {
            this.haveUppercaseAndLowwercase = true;
          } else {
            this.haveUppercaseAndLowwercase = false;
          }
        }
      });
  }

  cadastrarAluno() {
    this.toast.notify({
      message: 'Cadastrado com sucesso !',
      type: 'SUCCESS',
    });
  }

  // -- Toast demo methods --
  showSuccessToast() {
    this.toast.success('Operacao realizada com sucesso!');
  }
  showErrorToast() {
    this.toast.error('Ocorreu um erro ao processar a requisicao.');
  }
  showWarningToast() {
    this.toast.warning('Atencao: verifique os dados informados.');
  }
  showInfoToast() {
    this.toast.info('Sistema atualizado para versao 2.4.1');
  }

  // -- Loader demo methods --
  showLoader() {
    this.loader.show();
    setTimeout(() => this.loader.hide(), 3000);
  }
  hideLoader() {
    this.loader.hide();
  }

  cadastrar() {
    const password: string = this.form.controls.password.value || '';
    const confirmacaoSenha: string = this.confirmacaoSenha?.value || '';

    // Validação de senha
    if (!password || !confirmacaoSenha) {
      this.camposObrigatoriosSenha = true;
      this.toast.notify({
        message: 'As senhas não podem estar vazias.',
        type: 'WARNING',
      });
      return;
    }

    if (password !== confirmacaoSenha) {
      this.toast.notify({
        message: 'Senhas informadas não coincidem.',
        type: 'WARNING',
      });
      return;
    }

    if (password.length < 8 && confirmacaoSenha.length < 8) {
      this.toast.notify({
        message: 'Preencha a senha corretamente.',
        type: 'WARNING',
      });
      return;
    }

    if (!this.haveUppercaseAndLowwercase) {
      this.toast.notify({
        message: 'Preencha a senha corretamente.',
        type: 'WARNING',
      });
      return;
    }

    if (!this.contentNumbers) {
      this.toast.notify({
        message: 'Preencha a senha corretamente.',
        type: 'WARNING',
      });
      return;
    }
    if (!this.specialChars) {
      this.toast.notify({
        message: 'Preencha a senha corretamente.',
        type: 'WARNING',
      });
      return;
    }
    this.toast.notify({
      message: 'Cadastrado com sucesso !',
      type: 'SUCCESS',
    });
  }

  // API metadata
  // ---- BUTTON ----
  buttonApi: ShowcaseApiInput[] = [
    {
      name: 'icon',
      type: 'string',
      default: '-',
      description: 'Nome do Material Icon',
    },
    {
      name: 'iconPosition',
      type: "'left' | 'right'",
      default: "'left'",
      description: 'Posicao do icone',
    },
    {
      name: 'fieldButton',
      type: "'outline' | 'field'",
      default: "'field'",
      description: 'Estilo do botao',
    },
    {
      name: 'color',
      type: "'primary' | 'secundary' | 'warning' | 'success' | 'error' | 'stage'",
      default: "'primary'",
      description: 'Cor do botao',
    },
    {
      name: 'size',
      type: "'small' | 'middle'",
      default: "'middle'",
      description: 'Tamanho',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Desabilita o botao',
    },
    {
      name: 'border',
      type: 'boolean',
      default: 'true',
      description: 'Exibe borda (outline)',
    },
    {
      name: 'type',
      type: "'submit' | 'button'",
      default: "'button'",
      description: 'Tipo HTML do botao',
    },
  ];

  // ---- INPUT ----
  inputApi: ShowcaseApiInput[] = [
    {
      name: 'control',
      type: 'FormControl',
      default: 'new FormControl()',
      description: 'Controle reativo',
    },
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Label do campo',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "''",
      description: 'Texto placeholder',
    },
    {
      name: 'mask',
      type: 'string',
      default: "''",
      description: 'Mascara ngx-mask',
    },
    {
      name: 'type',
      type: 'string',
      default: "'text'",
      description: 'Tipo do input (text, date, etc.)',
    },
    {
      name: 'readonly',
      type: 'boolean',
      default: 'false',
      description: 'Modo somente leitura',
    },
  ];

  // ---- INPUT ICON ----
  inputIconApi: ShowcaseApiInput[] = [
    {
      name: 'control',
      type: 'FormControl',
      default: "new FormControl('')",
      description: 'Controle reativo',
    },
    {
      name: 'icon',
      type: 'string',
      default: '-',
      description: 'Nome do Material Icon',
    },
    {
      name: 'iconPosition',
      type: "'left' | 'right'",
      default: "'left'",
      description: 'Posicao do icone',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "''",
      description: 'Texto placeholder',
    },
    {
      name: 'mask',
      type: 'string',
      default: "''",
      description: 'Mascara ngx-mask',
    },
    {
      name: 'error',
      type: 'boolean',
      default: 'false',
      description: 'Estado de erro',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Desabilita o campo',
    },
    {
      name: 'border_radios',
      type: 'boolean',
      default: 'false',
      description: 'Bordas arredondadas',
    },
    {
      name: 'backGround',
      type: 'string',
      default: "''",
      description: 'Cor de fundo',
    },
  ];

  // ---- INPUT PASSWORD ----
  inputPasswordApi: ShowcaseApiInput[] = [
    {
      name: 'control',
      type: 'FormControl',
      default: 'new FormControl()',
      description: 'Controle reativo',
    },
    {
      name: 'placeholder',
      type: 'string',
      default: "''",
      description: 'Texto placeholder',
    },
    {
      name: 'error',
      type: 'boolean',
      default: 'false',
      description: 'Estado de erro',
    },
  ];

  // ---- TEXTAREA ----
  textareaApi: ShowcaseApiInput[] = [
    {
      name: 'control',
      type: 'FormControl',
      default: 'new FormControl()',
      description: 'Controle reativo',
    },
    { name: 'label', type: 'string', default: "''", description: 'Label' },
    {
      name: 'placeholder',
      type: 'string',
      default: "''",
      description: 'Placeholder',
    },
    {
      name: 'linhas',
      type: 'number',
      default: '10',
      description: 'Numero de linhas',
    },
    {
      name: 'readonly',
      type: 'boolean',
      default: 'false',
      description: 'Somente leitura',
    },
    {
      name: 'error',
      type: 'boolean',
      default: 'false',
      description: 'Estado de erro',
    },
  ];

  // ---- SELECT ----
  selectApi: ShowcaseApiInput[] = [
    {
      name: 'control',
      type: 'FormControl',
      default: 'new FormControl()',
      description: 'Controle reativo',
    },
    { name: 'label', type: 'string', default: "''", description: 'Label' },
    {
      name: 'options',
      type: 'OptionSelect[]',
      default: '[]',
      description: 'Lista de opcoes',
    },
    {
      name: 'icon',
      type: 'string',
      default: "'arrow_drop_down'",
      description: 'Icone do select',
    },
    {
      name: 'size',
      type: "'small' | 'middle'",
      default: "'middle'",
      description: 'Tamanho',
    },
    {
      name: 'error',
      type: 'boolean',
      default: 'false',
      description: 'Estado de erro',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Desabilita o select',
    },
    {
      name: 'borderRadios',
      type: 'boolean',
      default: 'false',
      description: 'Bordas arredondadas',
    },
  ];
  selectApiOut: ShowcaseApiOutput[] = [
    {
      name: 'changeValue',
      type: 'EventEmitter<any>',
      description: 'Emite o valor do control',
    },
    {
      name: 'changeOption',
      type: 'EventEmitter<OptionSelect>',
      description: 'Emite o objeto completo da opcao',
    },
  ];

  // ---- CHECKBOX ----
  checkboxApi: ShowcaseApiInput[] = [
    {
      name: 'checked',
      type: 'boolean',
      default: 'false',
      description: 'Estado do checkbox',
    },
    {
      name: 'control',
      type: 'FormControl',
      default: '-',
      description: 'Controle reativo',
    },
  ];
  checkboxApiOut: ShowcaseApiOutput[] = [
    {
      name: 'checkedChange',
      type: 'EventEmitter<boolean>',
      description: 'Emite quando muda o estado',
    },
  ];

  // ---- RADIO ----
  radioApi: ShowcaseApiInput[] = [
    {
      name: 'control',
      type: 'FormControl',
      default: 'new FormControl()',
      description: 'Controle reativo',
    },
    {
      name: 'value',
      type: 'any',
      default: '',
      description: 'Valor deste radio',
    },
  ];
  radioApiOut: ShowcaseApiOutput[] = [
    {
      name: 'valueChange',
      type: 'EventEmitter<any>',
      description: 'Emite quando valor coincide',
    },
  ];

  // ---- TOGGLE ----
  toggleApi: ShowcaseApiInput[] = [
    {
      name: 'control',
      type: 'FormControl',
      default: '-',
      description: 'Controle reativo',
    },
    {
      name: 'isChecked',
      type: 'boolean',
      default: 'false',
      description: 'Estado inicial',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Desabilita o toggle',
    },
    {
      name: 'icon',
      type: 'string',
      default: "''",
      description: 'Icone exibido',
    },
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Label ao lado',
    },
  ];
  toggleApiOut: ShowcaseApiOutput[] = [
    {
      name: 'changeToggle',
      type: 'EventEmitter<any>',
      description: 'Emite novo estado',
    },
  ];

  // ---- CHIPS ----
  chipsApi: ShowcaseApiInput[] = [
    { name: 'label', type: 'any', default: "''", description: 'Texto do chip' },
    {
      name: 'select',
      type: 'boolean',
      default: 'false',
      description: 'Se esta selecionado',
    },
  ];
  chipsApiOut: ShowcaseApiOutput[] = [
    {
      name: 'chipClicked',
      type: 'EventEmitter<any>',
      description: 'Emite label ao clicar',
    },
  ];

  // ---- CHIPS-SELECTS ----
  chipsSelectsApi: ShowcaseApiInput[] = [
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Texto do chip',
    },
    {
      name: 'color',
      type: "'primary' | 'warning' | 'success' | 'error' | 'info' | 'default'",
      default: "'default'",
      description: 'Cor do chip',
    },
    {
      name: 'mode',
      type: "'outline' | 'default'",
      default: "'default'",
      description: 'Modo visual',
    },
    {
      name: '_clicked',
      type: 'boolean',
      default: 'false',
      description: 'Estado selecionado',
    },
    {
      name: 'edit',
      type: 'boolean',
      default: 'false',
      description: 'Permite edicao',
    },
    {
      name: 'control',
      type: 'FormControl',
      default: '-',
      description: 'Controle reativo',
    },
  ];

  // ---- STEPPER ----
  stepperApi: ShowcaseApiInput[] = [
    {
      name: 'steps',
      type: 'steps[]',
      default: '[]',
      description: 'Lista de passos',
    },
  ];
  stepperApiOut: ShowcaseApiOutput[] = [
    {
      name: 'emitStep',
      type: 'EventEmitter<steps>',
      description: 'Emite passo ao clicar',
    },
  ];

  // ---- PAGINATOR ----
  paginatorApi: ShowcaseApiInput[] = [
    {
      name: 'totalItems',
      type: 'number',
      default: '-',
      description: 'Total de itens',
    },
    {
      name: 'pageSize',
      type: 'number',
      default: '-',
      description: 'Itens por pagina',
    },
    {
      name: 'currentPage',
      type: 'number',
      default: '1',
      description: 'Pagina atual',
    },
  ];
  paginatorApiOut: ShowcaseApiOutput[] = [
    {
      name: 'changePage',
      type: 'EventEmitter<number>',
      description: 'Emite numero da nova pagina',
    },
  ];

  // ---- TABLE ----
  tableApi: ShowcaseApiInput[] = [
    {
      name: 'headers',
      type: 'string[]',
      default: '[]',
      description: 'Colunas da tabela',
    },
  ];

  // ---- MODAL ----
  modalApi: ShowcaseApiInput[] = [
    {
      name: 'openOrClose',
      type: 'boolean',
      default: 'true',
      description: 'Abre/fecha modal',
    },
    {
      name: 'witdhModal',
      type: 'string',
      default: "''",
      description: 'Largura custom',
    },
  ];

  // ---- SIDEBAR ----
  sidebarApi: ShowcaseApiInput[] = [
    {
      name: 'title',
      type: 'string',
      default: "''",
      description: 'Titulo do sidebar',
    },
  ];

  // ---- DIVIDER ----
  dividerApiNote =
    'Componente standalone sem inputs ou outputs. Apenas renderiza uma linha divisoria.';

  // ---- ICONS ----
  iconDemoCategories = [
    {
      category: 'Formulario (input-icon, input-password)',
      icons: [
        'person',
        'email',
        'badge',
        'close',
        'visibility',
        'visibility_off',
        'info',
      ],
    },
    {
      category: 'Select / Dropdown',
      icons: ['arrow_drop_down', 'arrow_drop_up'],
    },
    {
      category: 'Toast / Feedback',
      icons: [
        'check_circle',
        'cancel',
        'warning',
        'notifications',
        'notifications_off',
        'notifications_active',
      ],
    },
    {
      category: 'Navegacao (menu)',
      icons: [
        'home',
        'dashboard',
        'school',
        'groups',
        'people',
        'event',
        'menu_book',
        'class',
        'description',
        'construction',
        'restaurant',
        'chat',
        'poll',
        'headset_mic',
        'support',
        'more_horiz',
        'arrow_back',
        'chevron_right',
      ],
    },
    {
      category: 'Acoes (botoes)',
      icons: [
        'save',
        'delete',
        'edit',
        'add',
        'close',
        'send',
        'lock',
        'star',
        'code',
        'warning',
        'arrow_back',
        'arrow_forward',
      ],
    },
    {
      category: 'Toggle / Status',
      icons: [
        'toggle_on',
        'toggle_off',
        'visibility',
        'visibility_off',
        'check_circle_outline',
        'cancel',
        'autorenew',
      ],
    },
  ];

  openDemoModal(width?: string) {
    // this.modalOpen = true;
    this.modalWidth = width || '';
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
    // this.toast.notify({
    //   message: this.sidebarOpen ? 'Sidebar aberta' : 'Sidebar fechada',
    //   type: 'INFO',
    // });
  }

  onDemoTabChange(value: any) {
    this.demoTabSelected = value;
  }
  onDemoTabChange2(value: any) {
    this.demoTabSelected = value;
  }
  onDemoTabChange3(value: any) {
    this.demoTabSelected = value;
  }

  // ---- TABS API ----
  tabsApi: ShowcaseApiInput[] = [
    {
      name: 'tabs',
      type: 'Tab[]',
      default: '[]',
      description: 'Lista de abas',
    },
    {
      name: 'border',
      type: 'boolean',
      default: 'true',
      description: 'Exibe borda',
    },
    {
      name: 'darkMode',
      type: 'boolean',
      default: 'false',
      description: 'Modo escuro',
    },
    {
      name: 'width',
      type: 'boolean',
      default: 'false',
      description: 'Largura expandida',
    },
  ];
  tabsApiOut: ShowcaseApiOutput[] = [
    {
      name: 'change',
      type: 'EventEmitter<any>',
      description: 'Emite value da aba ativa',
    },
  ];

  // ---- PERFIL API ----
  perfilApi: ShowcaseApiInput[] = [
    {
      name: 'nome',
      type: 'string',
      default: "''",
      description: 'Nome completo',
    },
    {
      name: 'size',
      type: "'small' | 'middle'",
      default: "'middle'",
      description: 'Tamanho do avatar',
    },
    {
      name: 'border',
      type: "'true' | 'none'",
      default: "'true'",
      description: 'Se tem borda',
    },
    {
      name: 'icon',
      type: 'boolean',
      default: 'false',
      description: 'Exibe icone',
    },
  ];

  // -- Advanced tab --
  btnSelectControl = new FormControl('');
  btnSelectValue = { label: '', value: '' };
  btnSelectOutput: any = null;
  chkModalControl = new FormControl(null);
  chkModalOutput: any = null;
  materiasOptions = [
    { label: 'Matematica', value: 'mat' },
    { label: 'Portugues', value: 'port' },
    { label: 'Historia', value: 'hist' },
    { label: 'Geografia', value: 'geo' },
    { label: 'Ciencias', value: 'ciencias' },
  ];

  // ---- BUTTON SELECT API ----
  buttonSelectApi: ShowcaseApiInput[] = [
    {
      name: 'label',
      type: 'string',
      default: "''",
      description: 'Label do botao',
    },
    {
      name: 'options',
      type: 'OptionSelect[]',
      default: '[]',
      description: 'Lista de opcoes',
    },
    {
      name: 'control',
      type: 'FormControl',
      default: 'new FormControl()',
      description: 'Controle reativo',
    },
    {
      name: 'valueOptionSelected',
      type: 'OptionSelect',
      default: "{ label: '', value: '' }",
      description: 'Opcao selecionada',
    },
    {
      name: 'icon',
      type: 'string',
      default: "'arrow_drop_down'",
      description: 'Icone',
    },
    {
      name: 'size',
      type: "'small' | 'middle'",
      default: "'middle'",
      description: 'Tamanho',
    },
    { name: 'border', type: 'boolean', default: 'true', description: 'Borda' },
  ];

  // ---- CHECKBOX MODAL API ----
  checkboxModalApi: ShowcaseApiInput[] = [
    { name: 'label', type: 'string', default: "''", description: 'Label' },
    {
      name: 'options',
      type: 'materiasSelect[]',
      default: '[]',
      description: 'Lista de materias',
    },
    {
      name: 'control',
      type: 'FormControl',
      default: 'new FormControl()',
      description: 'Controle reativo',
    },
    {
      name: 'valueOptionSelected',
      type: 'any',
      default: "{ label: '', value: '' }",
      description: 'Opcao selecionada',
    },
    {
      name: 'icon',
      type: 'string',
      default: "'arrow_drop_down'",
      description: 'Icone',
    },
    {
      name: 'size',
      type: "'small' | 'middle'",
      default: "'middle'",
      description: 'Tamanho',
    },
    { name: 'border', type: 'boolean', default: 'true', description: 'Borda' },
    { name: 'background', type: 'string', default: "''", description: 'Fundo' },
    {
      name: 'borderRadios',
      type: 'boolean',
      default: 'false',
      description: 'Bordas arredondadas',
    },
    {
      name: 'error',
      type: 'boolean',
      default: 'false',
      description: 'Estado de erro',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: 'false',
      description: 'Desabilita',
    },
  ];

  selectedMaterias: any[] = [];

  // -- Alerts API --
  alertApi: ShowcaseApiInput[] = [
    {
      name: 'type',
      type: "'success' | 'error' | 'warning' | 'info'",
      default: "'info'",
      description: 'Tipo do alerta',
    },
    {
      name: 'title',
      type: 'string',
      default: "''",
      description: 'Titulo do alerta',
    },
    {
      name: 'message',
      type: 'string',
      default: "''",
      description: 'Mensagem do alerta',
    },
    {
      name: 'closable',
      type: 'boolean',
      default: 'true',
      description: 'Exibe botao de fechar',
    },
    {
      name: 'outlined',
      type: 'boolean',
      default: 'false',
      description: 'Modo com borda (fundo transparente)',
    },
  ];

  // -- Skeleton API --
  skeletonApi: ShowcaseApiInput[] = [
    {
      name: 'width',
      type: 'string',
      default: "'100%'",
      description: 'Largura do skeleton',
    },
    {
      name: 'height',
      type: 'string',
      default: "'20px'",
      description: 'Altura do skeleton',
    },
    {
      name: 'borderRadius',
      type: 'string',
      default: "'4px'",
      description: 'Border radius (use 50% para circles)',
    },
  ];

  // -- Loader API --
  loaderApi: { name: string; params: string; return: string }[] = [
    {
      name: 'show()',
      params: 'loadingSubject?: Subject<boolean>',
      return: 'void',
    },
    {
      name: 'hide()',
      params: 'loadingSubject?: Subject<boolean>',
      return: 'void',
    },
    {
      name: 'executeWithLoader()',
      params: 'observable: Observable<T>, loadingSubject?: Subject<boolean>',
      return: 'Observable<T> com finalize()',
    },
  ];

  onCheckModalChange(event: any) {
    console.log('Checkbox Modal Change:', event);
    if (!event) return;
    const exists = this.selectedMaterias.find((m) => m.label === event.label);
    if (exists) {
      this.removeMateria(exists);
      return;
    }
    this.selectedMaterias.push(event);
  }

  removeMateria(materia: any) {
    this.selectedMaterias = this.selectedMaterias.filter(
      (m) => m.label !== materia.label,
    );
    const remainingLabels: any = this.selectedMaterias.map((m) => m.value);
    if (remainingLabels.length > 0) {
      this.chkModalControl.setValue(remainingLabels);
    } else {
      this.selectedMaterias = [];
      this.chkModalControl.setValue(null);
    }
  }

  lastStepClicked: any = null;

  onStepperChange(step: any) {
    this.lastStepClicked = step;
    console.log('Step:', step);
  }

  getMaterialIcon(tabId: string): string {
    const icons: Record<string, string> = {
      buttons: 'smart_button',
      inputs: 'title',
      selection: 'list',
      feedback: 'notifications',
      data: 'table_chart',
      layout: 'web',
      icons: 'star',
      directives: 'tune',
      advanced: 'bolt',
      alerts: 'notifications_active',
    };
    return icons[tabId] || 'circle';
  }
}
