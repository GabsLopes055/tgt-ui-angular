import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'tgt-stepper',
  standalone: true,
  imports: [NgClass],
  templateUrl: './stepper.component.html',
  styleUrl: './stepper.component.scss',
})
export class StepperComponent implements OnInit {
  @Input() steps: steps[] = [];
  @Output() emitStep: EventEmitter<steps> = new EventEmitter();

  ngOnInit(): void {}

  isVisible(index: number): boolean {
    const current = this.steps[index];
    const previous = this.steps[index - 1];

    if (!current.active) return false;
    if (previous && previous.active) return false;

    return true;
  }
}

export interface steps {
  label: string;
  value: any;
  active: boolean;
}
