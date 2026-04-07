import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { OptionSelect } from '../select/select.component';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'tgt-chips-modal',
  standalone: true,
  imports: [],
  templateUrl: './chips-modal.component.html',
  styleUrl: './chips-modal.component.scss'
})
export class ChipsModalComponent {

  isOpenModal = false;

  @Input() label: string = '';
  @Input() options: OptionSelect[] = [];
  @Input() valueOptionSelected: any = {label: '', value: ''};
  @Input() control: FormControl = new FormControl();
  @Input() icon: string = 'arrow_drop_down';
  @Input() size: 'small' | 'middle' = 'middle';
  @Input() border: boolean = true;
  @Input() background: string = '';
  @Input() borderRadios: boolean = false;
  @Input() error: boolean = false;
  @Output() changeValue = new EventEmitter();
  @Output() changeOption = new EventEmitter<OptionSelect>();

  ngOnChanges(changes: SimpleChanges) {
    if (changes['control'] && this.control.value) {
      const selectedOption = this.options.find(
        (option) => option.value === this.control.value
      );
      if (selectedOption) {
        this.label = selectedOption.label;
      }
    }
  }

  openModal() {
    this.isOpenModal = !this.isOpenModal;
  }

  optionSelect(option: OptionSelect) {
    // this.label = option.label;
    this.valueOptionSelected = option;
    this.isOpenModal = false;
    this.control.setValue(option.value);
    this.changeValue.emit(this.control.value);
    this.changeOption.emit(option);
  }
}
