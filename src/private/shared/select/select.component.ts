import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'tgt-select',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss',
})
export class SelectComponent {
  @Input() label: string = '';
  @Input() options: OptionSelect[] = [];
  @Input() control: FormControl = new FormControl();
  @Input() icon: string = 'arrow_drop_down';
  @Input() size: 'small' | 'middle' = 'middle';
  @Input() border: boolean = true;
  @Input() borderRadios: boolean = false;
  @Input() error: boolean = false;
  @Input() disabled: boolean = false;
  @Input() search: boolean = false;

  @Output() changeValue = new EventEmitter<any>();
  @Output() changeOption = new EventEmitter<OptionSelect>();

  isOpenModal = false;
  searchTerm = '';
  focusedIndex = -1;

  dropdownTop = 0;
  dropdownLeft = 0;
  dropdownWidth = 0;

  constructor(private el: ElementRef) {}

  get selectedOption(): OptionSelect | undefined {
    return this.options.find((o) => o.value === this.control.value);
  }

  get displayValue(): string {
    return this.selectedOption?.label ?? '';
  }

  get filteredOptions(): OptionSelect[] {
    if (!this.searchTerm) return this.options;
    const term = this.searchTerm.toLowerCase();
    return this.options.filter((o) =>
      o.label.toLowerCase().includes(term),
    );
  }

  get hasValue(): boolean {
    return !!this.control.value;
  }

  get borderColor(): string {
    if (this.disabled) return '#ccc';
    if (this.error) return '#EE0D43';
    if (this.isOpenModal) return '#00E554';
    return this.hasValue ? '#008A2F' : '#72796F';
  }

  get labelColor(): string {
    if (this.disabled) return '#aaa';
    if (this.error) return '#EE0D43';
    if (this.isOpenModal) return '#00E554';
    return this.hasValue ? '#008A2F' : '#72796F';
  }

  get height(): string {
    return this.size === 'small' ? '38px' : '46px';
  }

  openModal() {
    if (this.disabled) return;
    this.isOpenModal = !this.isOpenModal;
    if (this.isOpenModal) {
      const rect = this.el.nativeElement.getBoundingClientRect();
      this.dropdownWidth = rect.width;
      this.dropdownLeft = rect.left;
      this.dropdownTop = rect.bottom;
      this.focusedIndex = this.filteredOptions.findIndex(
        (o) => o.value === this.control.value,
      );
      if (this.focusedIndex === -1) this.focusedIndex = 0;
    } else {
      this.searchTerm = '';
    }
  }

  closeDropdown() {
    this.isOpenModal = false;
    this.searchTerm = '';
    this.focusedIndex = -1;
  }

  optionSelect(option: OptionSelect) {
    this.control.setValue(option.value);
    this.changeValue.emit(option.value);
    this.changeOption.emit(option);
    this.closeDropdown();
  }

  focusNext() {
    if (this.focusedIndex < this.filteredOptions.length - 1) {
      this.focusedIndex++;
    }
  }

  focusPrev() {
    if (this.focusedIndex > 0) {
      this.focusedIndex--;
    }
  }


  onKeyDown(event: KeyboardEvent) {
    if (this.disabled) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.isOpenModal) {
          this.openModal();
        } else {
          this.focusNext();
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (this.isOpenModal) {
          this.focusPrev();
        }
        break;
      case 'Enter':
        event.preventDefault();
        if (
          this.isOpenModal &&
          this.focusedIndex >= 0 &&
          this.focusedIndex < this.filteredOptions.length
        ) {
          this.optionSelect(this.filteredOptions[this.focusedIndex]);
        } else {
          this.openModal();
        }
        break;
      case 'Escape':
        event.preventDefault();
        this.closeDropdown();
        break;
    }
  }
}

export interface OptionSelect {
  label: string;
  value: any;
}
