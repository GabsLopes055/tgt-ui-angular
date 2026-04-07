import { SidebarService } from './sidebar.service';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '@angular/common';
import { isMobile } from '../utils/device.utils';

@Component({
  selector: 'sidebar',
  standalone: true,
  imports: [NgClass],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  @Input() title: string = '';
  @Input() sidebarOpen: boolean = false;
  @Output() sidebarClosed = new EventEmitter<boolean>();

  constructor(private readonly service: SidebarService) {}

  close() {
    // this.service.closeSide();
    this.sidebarClosed.emit(true);
  }

  protected readonly isMobile = isMobile;
}
