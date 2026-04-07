import { Component } from '@angular/core';

@Component({
  selector: 'lancar-notas',
  standalone: true,
  imports: [],
  templateUrl: './notas.component.html',
  styleUrl: './notas.component.scss'
})
export class NotasComponent {
  headers = ['Nome', 'Idade', 'Cidade'];
  data: any = [
    { nome: 'Gabriel', idade: 28, cidade: 'São Paulo' },
    { nome: 'Gabriel', idade: 28, cidade: 'São Paulo' },
    { nome: 'Gabriel', idade: 28, cidade: 'São Paulo' },
    { nome: 'Gabriel', idade: 28, cidade: 'São Paulo' },
    { nome: 'Gabriel', idade: 28, cidade: 'São Paulo' },
    { nome: 'Gabriel', idade: 28, cidade: 'São Paulo' },
    { nome: 'Lopes', idade: 30, cidade: 'Rio de Janeiro' }
  ];


  objectKeys(obj: any) {
    return Object.keys(obj);
  }

  updateValue(event: Event, rowIndex: number, key: string) {
    const value = (event.target as HTMLInputElement).value;
    this.data[rowIndex][key] = value;
  }

  navigateTable(event: KeyboardEvent, rowIndex: number, colIndex: number) {
    const inputs = Array.from(document.querySelectorAll('input')) as HTMLInputElement[];
    const currentIndex = rowIndex * this.headers.length + colIndex;
    let nextIndex = currentIndex;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = currentIndex + 1;
        break;
      case 'ArrowLeft':
        nextIndex = currentIndex - 1;
        break;
      case 'ArrowDown':
        nextIndex = currentIndex + this.headers.length;
        break;
      case 'ArrowUp':
        nextIndex = currentIndex - this.headers.length;
        break;
      default:
        return;
    }

    if (nextIndex >= 0 && nextIndex < inputs.length) {
      inputs[nextIndex].focus();
      event.preventDefault();
    }
  }
}
