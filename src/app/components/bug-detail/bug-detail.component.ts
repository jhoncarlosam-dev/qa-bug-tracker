import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BugService } from '../../services/bug.service';
import { Bug, BugStatus } from '../../models/bug.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-bug-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page-container" *ngIf="bug$ | async as bug">
      <!-- Header -->
      <div class="page-header">
        <div class="detail-header">
          <a routerLink="/bugs" class="back-link">← All Issues</a>
          <div class="detail-title-row">
            <span class="bug-id-large">{{ bug.id }}</span>
            <h1 class="detail-title">{{ bug.title }}</h1>
          </div>
          <div class="detail-meta">
            <span class="badge type-{{ bug.type }}">{{ getTypeIcon(bug.type) }} {{ bug.type }}</span>
            <span class="badge priority-{{ bug.priority }}">{{ bug.priority }}</span>
            <span class="badge severity-{{ bug.severity }}">{{ bug.severity }}</span>
            <span class="badge status-{{ bug.status }}">{{ getStatusLabel(bug.status) }}</span>
          </div>
        </div>
        <div class="detail-actions">
          <a [routerLink]="['/bugs/edit', bug.id]" class="btn-ghost">✎ Edit</a>
          <button class="btn-danger" (click)="deleteBug(bug.id)">Delete</button>
        </div>
      </div>

      <div class="detail-layout">
        <!-- Main content -->
        <div class="detail-main">

          <!-- Description -->
          <div class="detail-section">
            <h3 class="section-heading">Description</h3>
            <p class="detail-text">{{ bug.description }}</p>
          </div>

          <!-- Steps to reproduce -->
          <div class="detail-section" *ngIf="bug.stepsToReproduce">
            <h3 class="section-heading">Steps to Reproduce</h3>
            <pre class="detail-pre">{{ bug.stepsToReproduce }}</pre>
          </div>

          <!-- Expected / Actual -->
          <div class="result-grid" *ngIf="bug.expectedResult || bug.actualResult">
            <div class="result-card expected" *ngIf="bug.expectedResult">
              <h4 class="result-heading">✓ Expected Result</h4>
              <p class="detail-text">{{ bug.expectedResult }}</p>
            </div>
            <div class="result-card actual" *ngIf="bug.actualResult">
              <h4 class="result-heading">✕ Actual Result</h4>
              <p class="detail-text">{{ bug.actualResult }}</p>
            </div>
          </div>

          <!-- Tags -->
          <div class="detail-section" *ngIf="bug.tags.length">
            <h3 class="section-heading">Tags</h3>
            <div class="tags-list">
              <span *ngFor="let tag of bug.tags" class="tag">{{ tag }}</span>
            </div>
          </div>

          <!-- Status update -->
          <div class="detail-section">
            <h3 class="section-heading">Update Status</h3>
            <div class="status-actions">
              <button *ngFor="let s of statuses"
                class="status-btn"
                [class.active]="bug.status === s.value"
                (click)="updateStatus(bug.id, s.value)">
                {{ s.icon }} {{ s.label }}
              </button>
            </div>
          </div>

          <!-- Comments -->
          <div class="detail-section comments-section">
            <h3 class="section-heading">Activity ({{ bug.comments.length }})</h3>

            <div class="comments-list" *ngIf="bug.comments.length">
              <div *ngFor="let comment of bug.comments" class="comment">
                <div class="comment-avatar">{{ comment.author.charAt(0) }}</div>
                <div class="comment-body">
                  <div class="comment-header">
                    <strong>{{ comment.author }}</strong>
                    <span class="comment-date">{{ comment.createdAt | date:'MMM d, y HH:mm' }}</span>
                  </div>
                  <p class="comment-text">{{ comment.text }}</p>
                </div>
              </div>
            </div>

            <div class="comment-form">
              <div class="comment-avatar me">JA</div>
              <div class="comment-input-wrap">
                <textarea
                  class="form-input"
                  rows="3"
                  [(ngModel)]="newComment"
                  placeholder="Add a comment..."
                ></textarea>
                <button class="btn-primary btn-sm" (click)="addComment(bug.id)" [disabled]="!newComment.trim()">
                  Post Comment
                </button>
              </div>
            </div>
          </div>

        </div>

        <!-- Sidebar -->
        <div class="detail-sidebar">
          <div class="sidebar-section">
            <h4 class="sidebar-heading">Details</h4>
            <div class="sidebar-field">
              <span class="sidebar-label">Project</span>
              <span class="sidebar-value">{{ bug.project }}</span>
            </div>
            <div class="sidebar-field">
              <span class="sidebar-label">Reporter</span>
              <span class="sidebar-value">{{ bug.reporter }}</span>
            </div>
            <div class="sidebar-field">
              <span class="sidebar-label">Assignee</span>
              <span class="sidebar-value">{{ bug.assignee }}</span>
            </div>
            <div class="sidebar-field">
              <span class="sidebar-label">Environment</span>
              <span class="sidebar-value">{{ bug.environment || '—' }}</span>
            </div>
            <div class="sidebar-field">
              <span class="sidebar-label">Browser</span>
              <span class="sidebar-value">{{ bug.browser || '—' }}</span>
            </div>
          </div>

          <div class="sidebar-section">
            <h4 class="sidebar-heading">Dates</h4>
            <div class="sidebar-field">
              <span class="sidebar-label">Created</span>
              <span class="sidebar-value">{{ bug.createdAt | date:'MMM d, y' }}</span>
            </div>
            <div class="sidebar-field">
              <span class="sidebar-label">Updated</span>
              <span class="sidebar-value">{{ bug.updatedAt | date:'MMM d, y' }}</span>
            </div>
            <div class="sidebar-field" *ngIf="bug.resolvedAt">
              <span class="sidebar-label">Resolved</span>
              <span class="sidebar-value">{{ bug.resolvedAt | date:'MMM d, y' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="page-container" *ngIf="!(bug$ | async)">
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <p>Issue not found</p>
        <a routerLink="/bugs" class="btn-primary">Back to Issues</a>
      </div>
    </div>
  `
})
export class BugDetailComponent implements OnInit {
  bug$!: Observable<Bug | undefined>;
  newComment = '';

  statuses = [
    { value: 'open' as BugStatus, label: 'Open', icon: '●' },
    { value: 'in-progress' as BugStatus, label: 'In Progress', icon: '◑' },
    { value: 'resolved' as BugStatus, label: 'Resolved', icon: '✓' },
    { value: 'closed' as BugStatus, label: 'Closed', icon: '⬡' }
  ];

  constructor(
    private bugService: BugService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.bug$ = this.bugService.getById(id);
  }

  updateStatus(id: string, status: BugStatus) {
    this.bugService.updateStatus(id, status);
  }

  addComment(bugId: string) {
    if (!this.newComment.trim()) return;
    this.bugService.addComment(bugId, this.newComment.trim());
    this.newComment = '';
  }

  deleteBug(id: string) {
    if (confirm('Delete this issue? This cannot be undone.')) {
      this.bugService.delete(id);
      this.router.navigate(['/bugs']);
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
