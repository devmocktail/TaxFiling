import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SERVICES } from '../../shared/data/site-content';

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesComponent {
  protected readonly services = SERVICES;

  protected readonly process = [
    {
      step: '01',
      icon: 'upload_file',
      title: 'Share Your Details',
      text: 'Upload your documents securely through our encrypted portal in minutes.',
    },
    {
      step: '02',
      icon: 'fact_check',
      title: 'Expert Review',
      text: 'Our chartered accountants review and optimise your filing for maximum savings.',
    },
    {
      step: '03',
      icon: 'send',
      title: 'We File For You',
      text: 'We e-file your return and share the acknowledgement — no paperwork hassle.',
    },
    {
      step: '04',
      icon: 'verified',
      title: 'Relax & Track',
      text: 'Track status and get year-round support for any notices or queries.',
    },
  ];
}
