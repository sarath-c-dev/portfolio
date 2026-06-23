import { ApplicationConfig, APP_INITIALIZER, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';
import { environment } from '../environments/environment';
import { CONTACT_PORT } from './core/contact/contact.models';
import { MockContactAdapter } from './core/contact/mock-contact.adapter';
import { EmailJsContactAdapter } from './core/contact/emailjs-contact.adapter';
import { ThemeService } from './core/theme.service';

function initTheme(theme: ThemeService) {
  return () => theme.init();
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(withFetch()),
    provideAnimations(),
    {
      provide: CONTACT_PORT,
      useClass:
        environment.contactMode === 'mock' ? MockContactAdapter : EmailJsContactAdapter,
    },
    {
      provide: APP_INITIALIZER,
      useFactory: initTheme,
      deps: [ThemeService],
      multi: true,
    },
  ],
};
