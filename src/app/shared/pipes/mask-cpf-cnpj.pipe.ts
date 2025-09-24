import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'maskCpfCnpj',
  standalone: true
})
export class MaskCpfCnpjPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';

    const cpfCnpj = value.replace(/\D/g, '');

    if (cpfCnpj.length === 11) {
      return cpfCnpj.replace(/(\d{3})\d{3}\d{3}(\d{2})/, '$1.***.***-$2');
    }

    if (cpfCnpj.length === 14) {
      return cpfCnpj.replace(/(\d{2})\d{3}\d{3}(\d{4})(\d{2})/, '$1.***.***/****-$3');
    }

    return value;
  }
}
