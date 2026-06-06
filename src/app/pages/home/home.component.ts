import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';

import {
  BENEFITS,
  COMPANY,
  FAQS,
  FEATURES,
  STATS,
  TESTIMONIALS,
} from '../../shared/data/site-content';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatExpansionModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  protected readonly company = COMPANY;
  protected readonly features = FEATURES;
  protected readonly benefits = BENEFITS;
  protected readonly testimonials = TESTIMONIALS;
  protected readonly faqs = FAQS;
  protected readonly stats = STATS;

  /** Helper to render a star rating as an array for @for. */
  protected stars(count: number): number[] {
    return Array.from({ length: count });
  }
}
