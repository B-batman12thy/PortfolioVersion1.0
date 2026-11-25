import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

/** Shared UI state: whether the intro preloader has finished. */
@Injectable({ providedIn: 'root' })
export class UiService {
  readonly ready$ = new BehaviorSubject<boolean>(false);
}
