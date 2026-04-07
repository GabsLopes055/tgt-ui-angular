import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormControl } from '@angular/forms';
import { CheckboxComponent } from '../checkbox/checkbox.component';
import { NgClass } from '@angular/common';

@Component({
  selector: 'tgt-checkbox-modal',
  standalone: true,
  imports: [CheckboxComponent, NgClass],
  templateUrl: './checkbox-modal.component.html',
  styleUrl: './checkbox-modal.component.scss',
})
export class CheckboxModalComponent {
  isOpenModal = false;

  @Input() label: string = '';
  @Input() options: materiasSelect[] = [];
  @Input() valueOptionSelected: any = { label: '', value: '' };
  @Input() control: FormControl = new FormControl();
  @Input() icon: string = 'arrow_drop_down';
  @Input() size: 'small' | 'middle' = 'middle';
  @Input() border: boolean = true;
  @Input() background: string = '';
  @Input() borderRadios: boolean = false;
  @Input() error: boolean = false;
  @Input() disabled: boolean = false;
  @Output() changeValue = new EventEmitter();
  @Output() changeOption = new EventEmitter<materiasSelect>();

  ngOnChanges(changes: SimpleChanges) {
    if (changes['control'] && this.control.value) {
      const selectedOption = this.options.find(
        (option) => option.value === this.control.value,
      );
      if (selectedOption) {
        this.label = selectedOption.label;
      }
    }
  }

  openModal() {
    if (!this.disabled) {
      this.isOpenModal = !this.isOpenModal;
    }
  }

  optionSelect(option: materiasSelect) {
    // this.label = option.label;
    // this.isOpenModal = false;
    this.valueOptionSelected = option;
    this.control.setValue(option.value);
    this.changeOption.emit(option);
    this.changeValue.emit(option);
  }
}
export interface materiasSelect {
  label: string;
  value: any;
}
