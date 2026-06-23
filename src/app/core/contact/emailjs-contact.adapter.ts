import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { from, map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ContactMessage, ContactPort } from './contact.models';

@Injectable()
export class EmailJsContactAdapter implements ContactPort {
  send(message: ContactMessage): Observable<void> {
    const { serviceId, templateId, publicKey } = environment.emailJs;

    if (!serviceId || !templateId || !publicKey) {
      return new Observable((subscriber) => {
        subscriber.error(
          new Error('EmailJS is not configured. Add credentials to environment.ts')
        );
      });
    }

    return from(
      emailjs.send(
        serviceId,
        templateId,
        {
          from_name: `${message.firstName} ${message.lastName}`,
          from_email: message.email,
          subject: message.subject,
          message: message.message,
        },
        publicKey
      )
    ).pipe(map(() => undefined));
  }
}
