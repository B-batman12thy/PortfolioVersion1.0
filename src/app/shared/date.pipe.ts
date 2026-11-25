import { Pipe, PipeTransform } from '@angular/core';
import { TranslationService } from '../services/translation.service';

/** Formats an ISO date in the current language, e.g. "18 nov. 2026" / "Nov 18, 2026". */
@Pipe({ name: 'localDate', pure: false })
export class LocalDatePipe implements PipeTransform {
  constructor(private i18n: TranslationService) {}

  transform(iso: string): string {
    const lang = this.i18n.getCurrentLanguage() === 'fr' ? 'fr-FR' : 'en-US';
    return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short', year: 'numeric' })
      .format(new Date(iso + 'T12:00:00'));
  }
}
