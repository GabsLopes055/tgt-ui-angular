import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'horas',
  standalone: true,
})
export class HorasPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '00H:00M';

    // Supondo que value está no formato "HH:mm:ss.SSS"
    // Pode usar split para pegar só horas e minutos
    const partes = value.split(':');
    if (partes.length < 2) return value; // não tem minutos?

    return `${partes[0] + 'H'}:${partes[1] + 'M'}`; // só HH:mm
  }
}
