import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'summary',
  standalone: true,
})
export class SummaryPipe implements PipeTransform {
  transform(value: string | undefined, limit: number = 50): string | null {
    if (typeof value === 'undefined')
      return null;

    return value.length > limit ? value.substring(0, limit) + '...' : value;
  }
}
