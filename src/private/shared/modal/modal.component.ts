import { Component, Input } from '@angular/core';
import { ModalService } from './modal.service';

@Component({
  selector: 'tgt-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})
export class ModalComponent {
  @Input() openOrClose: boolean = false;
  @Input() witdhModal: string = '250px';

  constructor(private readonly modalService: ModalService) {}

  close() {
    if (this.openOrClose) {
      this.modalService.close();
    }
  }
}
