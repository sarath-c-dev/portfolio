import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CONTACT_PORT } from '../../core/contact/contact.models';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  private readonly contactPort = inject(CONTACT_PORT);

  contactForm: FormGroup = this.fb.group({
    firstname: ['', Validators.required],
    lastname: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  submitting = false;
  status: 'idle' | 'success' | 'error' = 'idle';
  statusMessage = '';

  onSubmit(): void {
    if (this.contactForm.invalid || this.submitting) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const v = this.contactForm.value;
    this.submitting = true;
    this.status = 'idle';

    this.contactPort
      .send({
        firstName: v.firstname,
        lastName: v.lastname,
        email: v.email,
        subject: v.subject,
        message: v.message,
      })
      .pipe(finalize(() => (this.submitting = false)))
      .subscribe({
        next: () => {
          this.status = 'success';
          this.statusMessage = 'Thanks! Your message was sent successfully.';
          this.contactForm.reset();
        },
        error: (err: Error) => {
          this.status = 'error';
          this.statusMessage =
            err?.message ?? 'Something went wrong. Please try again or email me directly.';
        },
      });
  }

  hasError(controlName: string, errorCode: string): boolean {
    const c = this.contactForm.get(controlName);
    return !!(c && c.touched && c.hasError(errorCode));
  }
}
