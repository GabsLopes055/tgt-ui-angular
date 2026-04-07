import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cep',
  standalone: true
})
export class CepPipe implements PipeTransform {

  transform(value: string, ...args: unknown[]): unknown {
    if (!value) return '';

    const cep = value.toString().replace(/\D/g, ''); // Remove caracteres não numéricos
    if (cep.length !== 8) return value.toString(); // Retorna valor original se não for um CEP válido

    return `${cep.slice(0, 2)}.${cep.slice(2, 5)}-${cep.slice(5)}`;
  }


}
