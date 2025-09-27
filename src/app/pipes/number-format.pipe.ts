import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberFormat',
  standalone: true
})
export class NumberFormatPipe implements PipeTransform {
  transform(value: number | null, decimalCount = 2): string {
    return typeof value === 'number' ? value.toFixed(decimalCount) : 'N/A';
  }
}
