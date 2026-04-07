import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phoneFormat',
  standalone: true
})
export class PhoneFormatPipe implements PipeTransform {
  transform(value: string | number): string {
    if (!value) return '';

    let phone = value.toString().replace(/\D/g, ''); // Remove tudo que não for número

    if (phone.length === 11) {
      return `(${phone.substring(0, 2)}) ${phone.substring(2, 3)} ${phone.substring(3, 7)}-${phone.substring(7)}`;
    }

    return value.toString(); // Retorna o valor original se não tiver 11 dígitos
  }
}
