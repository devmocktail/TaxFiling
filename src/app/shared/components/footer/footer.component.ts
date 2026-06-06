import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { COMPANY, SERVICES, WHATSAPP_LINK } from '../../data/site-content';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  protected readonly company = COMPANY;
  protected readonly whatsappLink = WHATSAPP_LINK;
  protected readonly year = 2026;

  protected readonly quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ];

  protected readonly serviceLinks = SERVICES.slice(0, 5).map((s) => s.title);

  protected readonly socials = [
    { label: 'Facebook', icon: 'facebook', url: 'https://facebook.com' },
    { label: 'Twitter / X', icon: 'alternate_email', url: 'https://twitter.com' },
    { label: 'LinkedIn', icon: 'work', url: 'https://linkedin.com' },
    { label: 'Instagram', icon: 'photo_camera', url: 'https://instagram.com' },
  ];
}
