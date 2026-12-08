import { Pipe, PipeTransform } from '@angular/core';

/**
 * Turns plain text into safe, lightly formatted HTML:
 *  - **word** becomes <strong>word</strong> (rendered in the accent colour)
 *  - with `dot`, a trailing "." is wrapped in an accent span
 * The input is escaped first, so only these two tags can be produced.
 */
@Pipe({ name: 'rich' })
export class RichPipe implements PipeTransform {
  transform(value: string, mode?: 'dot'): string {
    let html = (value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    if (mode === 'dot' && html.endsWith('.')) {
      html = html.slice(0, -1) + '<span class="accent-dot">.</span>';
    }
    return html;
  }
}
