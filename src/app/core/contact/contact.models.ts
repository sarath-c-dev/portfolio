export interface ContactMessage {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
}

import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

export interface ContactPort {
  send(message: ContactMessage): Observable<void>;
}

export const CONTACT_PORT = new InjectionToken<ContactPort>('CONTACT_PORT');
