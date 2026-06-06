import { ChangeDetectionStrategy, Component, computed } from '@angular/core';

import { COMPANY } from '../../data/site-content';

@Component({
  selector: 'app-whatsapp-button',
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappButtonComponent {
  /** Pre-filled WhatsApp deep link with the enquiry message. */
  protected readonly link = computed(
    () =>
      `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
        COMPANY.whatsappMessage,
      )}`,
  );
}
