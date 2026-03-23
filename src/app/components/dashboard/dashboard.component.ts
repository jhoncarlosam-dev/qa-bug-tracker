import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BugService } from '../../services/bug.service';
import { Bug, BugStats } from '../../models/bug.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1 class="page-title">Dashboard</h1>
          <p class="page-subtitle">Overview of all QA issues and project health</p>
        </div>
        <a routerLink="/bugs/new" class="btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          New Issue
        </a>
      </div>

      <!-- Stats Grid -->
      <ng-container *ngIf="stats$ | async as stats">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon total">⬡</div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.total }}</span>
              <span class="stat-label">Total Issues</span>
            </div>
          </div>
          <div class="stat-card clickable" routerLink="/bugs" [queryParams]="{status:'open'}">
            <div class="stat-icon open">●</div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.open }}</span>
              <span class="stat-label">Open</span>
            </div>
          </div>
          <div class="stat-card clickable" routerLink="/bugs" [queryParams]="{status:'in-progress'}">
            <div class="stat-icon progress">◑</div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.inProgress }}</span>
              <span class="stat-label">In Progress</span>
            </div>
          </div>
          <div class="stat-card clickable" routerLink="/bugs" [queryParams]="{status:'resolved'}">
            <div class="stat-icon resolved">✓</div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.resolved }}</span>
              <span class="stat-label">Resolved</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon critical">!</div>
            <div class="stat-info">
              <span class="stat-value">{{ stats.critical }}</span>
              <span class="stat-label">Critical</span>
            </div>
          </div>
        </div>

        <!-- Priority Breakdown -->
        <div class="priority-bar-section">
          <h2 class="section-title">Priority Breakdown</h2>
          <div class="priority-bars">
            <div class="pbar-item">
              <span class="pbar-label">Critical</span>
              <div class="pbar-track">
                <div class="pbar-fill critical" [style.width.%]="(stats.critical / stats.total) * 100"></div>
              </div>
              <span class="pbar-count">{{ stats.critical }}</span>
            </div>
            <div class="pbar-item">
              <span class="pbar-label">High</span>
              <div class="pbar-track">
                <div class="pbar-fill high" [style.width.%]="(stats.high / stats.total) * 100"></div>
              </div>
              <span class="pbar-count">{{ stats.high }}</span>
            </div>
            <div class="pbar-item">
              <span class="pbar-label">Medium</span>
              <div class="pbar-track">
                <div class="pbar-fill medium" [style.width.%]="(stats.medium / stats.total) * 100"></div>
              </div>
              <span class="pbar-count">{{ stats.medium }}</span>
            </div>
            <div class="pbar-item">
              <span class="pbar-label">Low</span>
              <div class="pbar-track">
                <div class="pbar-fill low" [style.width.%]="(stats.low / stats.total) * 100"></div>
              </div>
              <span class="pbar-count">{{ stats.low }}</span>
            </div>
          </div>
        </div>
      </ng-container>

      <!-- Recent Issues -->
      <div class="recent-section">
        <div class="section-header">
          <h2 class="section-title">Recent Issues</h2>
          <a routerLink="/bugs" class="view-all">View all →</a>
        </div>
        <div class="recent-list">
          <ng-container *ngIf="recentBugs$ | async as bugs">
            <a *ngFor="let bug of bugs" [routerLink]="['/bugs', bug.id]" class="recent-item">
              <div class="recent-left">
                <span class="bug-id">{{ bug.id }}</span>
                <span class="bug-title">{{ bug.title }}</span>
              </div>
              <div class="recent-right">
                <span class="badge priority-{{ bug.priority }}">{{ bug.priority }}</span>
                <span class="badge status-{{ bug.status }}">{{ bug.status }}</span>
                <span class="recent-project">{{ bug.project }}</span>
              </div>
            </a>
          </ng-container>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  stats$!: Observable<BugStats>;
  recentBugs$!: Observable<Bug[]>;

  constructor(private bugService: BugService) {}

  ngOnInit() {
    this.stats$ = this.bugService.getStats();
    this.recentBugs$ = this.bugService.getAll().pipe(
      // map is not imported here — using a workaround with async pipe + slice
    ) as any;

    // Use map for recent bugs
    const { map } = require('rxjs/operators');
    this.recentBugs$ = this.bugService.getAll().pipe(
      map((bugs: Bug[]) => [...bugs].sort((a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      ).slice(0, 5))
    );
  }
}
