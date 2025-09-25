import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'maskCpfCnpj',
  standalone: true
})
export class MaskCpfCnpjPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return '';

    const digits = String(value).replace(/\D/g, '');

    if (digits.length <= 11) {
      return digits
        .replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.***.***-$4');
    } else {
      return digits
        .replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.***.***/****-$5');
    }
  }
}
