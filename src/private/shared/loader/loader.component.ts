import { Component, Input } from '@angular/core';
import { Subject } from 'rxjs';
import { LoaderService } from './loader.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'tgt-loader',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
})
export class LoaderComponent {
  @Input() size: 'small' | 'middle' | 'large' = 'middle';

  get isLoading(): Subject<boolean> {
    return this._loaderService.isLoading;
  }

  constructor(private _loaderService: LoaderService) {}
}
