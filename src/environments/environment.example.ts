/**
 * Copy to environment.ts (production) and fill EmailJS values.
 * For local email testing, set contactMode: 'emailjs' in environment.development.ts.
 */
export const environment = {
  production: true,
  contactMode: 'emailjs' as 'mock' | 'emailjs',
  emailJs: {
    serviceId: 'YOUR_SERVICE_ID',
    templateId: 'YOUR_TEMPLATE_ID',
    publicKey: 'YOUR_PUBLIC_KEY',
  },
};
