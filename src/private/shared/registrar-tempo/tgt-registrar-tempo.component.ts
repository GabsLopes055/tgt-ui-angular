import { CommonModule, NgClass } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'tgt-registrar-tempo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NgClass],
  templateUrl: './tgt-registrar-tempo.component.html',
  styleUrl: './tgt-registrar-tempo.component.scss',
})
export class RegistrarTempoComponent {
  @Input() horasInput: string = '00';
  @Input() minutosInput: string = '00';

  @Output() tempoSelecionado = new EventEmitter<string>();

  tempoForm: FormGroup = new FormGroup({
    horas: new FormControl(''),
    minutos: new FormControl(''),
  });

  horas: string[] = Array.from({ length: 12 }, (_, i) =>
    i.toString().padStart(2, '0'),
  );
  minutos: string[] = Array.from({ length: 60 }, (_, i) =>
    i.toString().padStart(2, '0'),
  );

  constructor() {}

  ngOnChanges(changes: SimpleChanges): void {
    this.tempoForm.patchValue({
      horas: String(this.horasInput ?? '0'),
      minutos: String(this.minutosInput ?? '0'),
    });
    this.onChange();
  }

  onChange() {
    const horas = this.tempoForm.value.horas;
    const minutos = this.tempoForm.value.minutos;

    const tempoFormatado = `${horas}:${minutos}`;

    this.tempoSelecionado.emit(tempoFormatado);
  }
}
