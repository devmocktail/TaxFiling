import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { STATS, TEAM } from '../../shared/data/site-content';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  protected readonly team = TEAM;
  protected readonly stats = STATS;

  protected readonly values = [
    {
      icon: 'flag',
      title: 'Our Mission',
      text: 'To make tax filing simple, transparent and stress-free for every Indian — empowering individuals and businesses to stay compliant while saving more.',
    },
    {
      icon: 'visibility',
      title: 'Our Vision',
      text: 'To become India’s most trusted digital tax partner, where expert guidance and technology meet to deliver effortless financial peace of mind.',
    },
  ];

  protected readonly principles = [
    { icon: 'handshake', title: 'Integrity', text: 'Honest, transparent advice — always in your best interest.' },
    { icon: 'speed', title: 'Efficiency', text: 'Streamlined processes that save you time and money.' },
    { icon: 'diversity_3', title: 'Customer First', text: 'Your satisfaction drives every decision we make.' },
    { icon: 'shield', title: 'Security', text: 'Your data protected with bank-grade encryption.' },
  ];
}
