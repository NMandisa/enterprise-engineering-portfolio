import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnalyticsService } from '../../../../core/analytics/analytics.service';
import { OVERVIEW_DATA } from '../../data/home.data';
import { OverviewContent } from '../../models/home.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  private readonly analyticsService = inject(AnalyticsService);

  readonly content: OverviewContent = OVERVIEW_DATA;
  readonly currentYear = new Date().getFullYear();

  get yearsOfExperience(): number {
    return this.currentYear - this.content.careerStartYear;
  }

  get verifiedCertCount(): number {
    return this.content.credentials.filter(c => c.status === 'Verified').length;
  }

  get completedTrainingCount(): number {
    return this.content.credentials.filter(c => c.status === 'Completed Training').length;
  }

  trackAction(actionName: string): void {
    this.analyticsService.trackCustomEvent('home_page_click', { action: actionName });
  }
}