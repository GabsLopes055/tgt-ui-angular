import { Component, Input } from '@angular/core';
import { NotificationService } from './notification.service';

@Component({
  selector: 'notification',
  standalone: true,
  imports: [],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent {
@Input() title: string = '';

  constructor(
    private readonly service: NotificationService
  ) {}

  close() {
    this.service.closeSide();
  }
}
