import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'tgt-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
})
export class AlertComponent {
  @Input() type: 'success' | 'error' | 'warning' | 'info' = 'info';
  @Input() title = '';
  @Input() message = '';
  @Input() closable = true;
  @Input() outlined = false;

  visible = true;

  get icon(): string {
    const icons = {
      success: 'check_circle',
      error: 'cancel',
      warning: 'warning',
      info: 'info',
    };
    return icons[this.type];
  }

  close(): void {
    this.visible = false;
  }
}
