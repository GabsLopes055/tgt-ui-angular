import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cpfCnpj',
  standalone: true
})
export class CpfCnpjPipe implements PipeTransform {

  transform(value: string, ...args: unknown[]): unknown {
    if (!value) {
      return value;
    }

    const cleanedValue = value.replace(/\D/g, '');

    if (cleanedValue.length === 11) {
      // Format as CPF: XXX.XXX.XXX-XX
      return cleanedValue.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    } else if (cleanedValue.length === 14) {
      // Format as CNPJ: XX.XXX.XXX/XXXX-XX
      return cleanedValue.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
    }

    return value; // Return original value if not 11 or 14 digits
  }

}
