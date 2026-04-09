import { Pipe, PipeTransform } from '@angular/core';

import { formatCpf } from '../utils/cpf.util';

@Pipe({
  name: 'cpf',
  standalone: true
})
export class CpfPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    return formatCpf(value);
  }
}
