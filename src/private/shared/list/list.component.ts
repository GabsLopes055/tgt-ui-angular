import { Component, inject, input } from '@angular/core';
import { LoaderService } from '../loader/loader.service';
import { Subject } from 'rxjs';

@Component({
  selector: 'tgt-list',
  standalone: true,
  imports: [],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
})
export class ListComponent {
  private loaderService = inject(LoaderService);
  isLoading: Subject<boolean> = this.loaderService.isLoading;
  overflow = input(true);
}
