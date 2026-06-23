import { Injectable } from '@angular/core';
import { delay, Observable, of, tap } from 'rxjs';
import { ContactMessage, ContactPort } from './contact.models';

@Injectable()
export class MockContactAdapter implements ContactPort {
  send(message: ContactMessage): Observable<void> {
    return of(undefined).pipe(
      delay(800),
      tap(() => console.info('[MockContact] Message captured:', message))
    );
  }
}
