import { Component, Input } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  ReactiveFormsModule,
} from '@angular/forms';

@Component({
  selector: 'tgt-input-password',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './input-password.component.html',
  styleUrl: './input-password.component.scss',
})
export class InputPasswordComponent {
  isFocused!: boolean;
  isSelect!: boolean;
  @Input() error: boolean = false;
  @Input() type!: string;
  @Input() placeholder: string = '';
  @Input() control: FormControl | AbstractControl = new FormControl();
  campoPassword: boolean = false;

  validarValor() {
    if (this.control.value != '') {
      this.error = false;
    } else {
      this.error = true;
    }
  }

  mostrarSenha() {
    this.campoPassword = !this.campoPassword;
  }

  get formControl(): FormControl {
    return this.control as FormControl;
  }
}
