import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BugService } from '../../services/bug.service';
import { Bug, BugStatus, BugPriority } from '../../models/bug.model';
import { map } from 'rxjs/operators';
import { Observable, combineLatest, BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-bug-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1 class="page-title">All Issues</h1>
          <p class="page-subtitle" *ngIf="filteredBugs$ | async as bugs">
            {{ bugs.length }} issue{{ bugs.length !== 1 ? 's' : '' }} found
          </p>
        </div>
        <a routerLink="/bugs/new" class="btn-primary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          New Issue
        </a>
      </div>

      <!-- Filters -->
      <div class="filters-bar">
        <input
          class="search-input"
          type="text"
          placeholder="Search issues..."
          [(ngModel)]="searchTerm"
          (input)="applyFilters()"
        />
        <select class="filter-select" [(ngModel)]="statusFilter" (change)="applyFilters()">
          <option value="">All Statuses</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
        <select class="filter-select" [(ngModel)]="priorityFilter" (change)="applyFilters()">
          <option value="">All Priorities</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select class="filter-select" [(ngModel)]="projectFilter" (change)="applyFilters()">
          <option value="">All Projects</option>
          <option value="CheckPlus">CheckPlus</option>
          <option value="IDP Health">IDP Health</option>
          <option value="Obras">Obras</option>
        </select>
        <button class="btn-clear" (click)="clearFilters()" *ngIf="hasActiveFilters()">
          Clear filters ✕
        </button>
      </div>

      <!-- Issues Table -->
      <div class="table-wrapper">
        <table class="issues-table">
          <thead>
            <tr>
              <th class="col-id">ID</th>
              <th class="col-title">Title</th>
              <th class="col-project">Project</th>
              <th class="col-priority">Priority</th>
              <th class="col-status">Status</th>
              <th class="col-assignee">Assignee</th>
              <th class="col-date">Updated</th>
              <th class="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            <ng-container *ngIf="filteredBugs$ | async as bugs">
              <tr *ngFor="let bug of bugs" class="issue-row">
                <td class="col-id">
                  <a [routerLink]="['/bugs', bug.id]" class="bug-id-link">{{ bug.id }}</a>
                </td>
                <td class="col-title">
                  <a [routerLink]="['/bugs', bug.id]" class="bug-title-link">
                    <span class="type-icon" [class]="'type-' + bug.type">{{ getTypeIcon(bug.type) }}</span>
                    {{ bug.title }}
                  </a>
                  <div class="bug-tags" *ngIf="bug.tags.length">
                    <span *ngFor="let tag of bug.tags.slice(0,3)" class="tag">{{ tag }}</span>
                  </div>
                </td>
                <td class="col-project">{{ bug.project }}</td>
                <td class="col-priority">
                  <span class="badge priority-{{ bug.priority }}">{{ bug.priority }}</span>
                </td>
                <td class="col-status">
                  <span class="badge status-{{ bug.status }}">{{ getStatusLabel(bug.status) }}</span>
                </td>
                <td class="col-assignee">{{ bug.assignee }}</td>
                <td class="col-date">{{ bug.updatedAt | date:'MMM d' }}</td>
                <td class="col-actions">
                  <a [routerLink]="['/bugs', bug.id]" class="action-btn view-btn" title="View">👁</a>
                  <a [routerLink]="['/bugs/edit', bug.id]" class="action-btn edit-btn" title="Edit">✎</a>
                  <button class="action-btn delete-btn" title="Delete" (click)="deleteBug(bug.id, $event)">✕</button>
                </td>
              </tr>
              <tr *ngIf="bugs.length === 0">
                <td colspan="8" class="empty-state">
                  <div class="empty-icon">🔍</div>
                  <div>No issues found</div>
                  <a routerLink="/bugs/new" class="btn-primary mt-2">Create first issue</a>
                </td>
              </tr>
            </ng-container>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class BugListComponent implements OnInit {
  searchTerm = '';
  statusFilter = '';
  priorityFilter = '';
  projectFilter = '';

  allBugs: Bug[] = [];
  filteredBugsSubject = new BehaviorSubject<Bug[]>([]);
  filteredBugs$ = this.filteredBugsSubject.asObservable();

  constructor(private bugService: BugService, private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['status']) this.statusFilter = params['status'];
      if (params['priority']) this.priorityFilter = params['priority'];
    });

    this.bugService.getAll().subscribe(bugs => {
      this.allBugs = bugs;
      this.applyFilters();
    });
  }

  applyFilters() {
    let result = [...this.allBugs];
    if (this.searchTerm)
      result = result.filter(b =>
        b.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        b.id.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        b.description.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    if (this.statusFilter) result = result.filter(b => b.status === this.statusFilter);
    if (this.priorityFilter) result = result.filter(b => b.priority === this.priorityFilter);
    if (this.projectFilter) result = result.filter(b => b.project === this.projectFilter);
    this.filteredBugsSubject.next(result.sort((a,b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    ));
  }

  clearFilters() {
    this.searchTerm = '';
    this.statusFilter = '';
    this.priorityFilter = '';
    this.projectFilter = '';
    this.applyFilters();
  }

  hasActiveFilters(): boolean {
    return !!(this.searchTerm || this.statusFilter || this.priorityFilter || this.projectFilter);
  }

  deleteBug(id: string, e: Event) {
    e.preventDefault();
    if (confirm('Delete this issue? This cannot be undone.')) {
      this.bugService.delete(id);
    }
  }

  getTypeIcon(type: string): string {
    const icons: Record<string, string> = {
      bug: '🐛', feature: '✨', improvement: '⬆', task: '☑'
    };
    return icons[type] || '●';
  }

  getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      'open': 'Open', 'in-progress': 'In Progress',
      'resolved': 'Resolved', 'closed': 'Closed'
    };
    return labels[status] || status;
  }
}
