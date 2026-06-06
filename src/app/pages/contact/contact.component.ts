import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { COMPANY, SERVICES, WHATSAPP_LINK } from '../../shared/data/site-content';
import { ContactSubmission } from '../../shared/models/site.models';

@Component({
  selector: 'app-contact',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);

  protected readonly company = COMPANY;
  protected readonly whatsappLink = WHATSAPP_LINK;
  protected readonly serviceOptions = SERVICES.map((s) => s.title);

  /** Whether the success confirmation should be shown. */
  protected readonly submitted = signal(false);

  /** In-memory store of submissions (no backend — local state only). */
  protected readonly submissions = signal<ContactSubmission[]>([]);

  protected readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    // Indian mobile: 10 digits starting 6-9.
    mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    service: ['', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected readonly contactInfo = [
    {
      icon: 'call',
      title: 'Call Us',
      value: COMPANY.phone,
      href: COMPANY.phoneHref,
    },
    {
      icon: 'mail',
      title: 'Email Us',
      value: COMPANY.email,
      href: COMPANY.emailHref,
    },
    {
      icon: 'chat',
      title: 'WhatsApp',
      value: 'Chat with us to file your taxes',
      href: WHATSAPP_LINK,
    },
  ];

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const submission = this.form.getRawValue() as ContactSubmission;
    this.submissions.update((list) => [...list, submission]);

    this.submitted.set(true);
    this.form.reset();
  }

  protected resetSuccess(): void {
    this.submitted.set(false);
  }
}
