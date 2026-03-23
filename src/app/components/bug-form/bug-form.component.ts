import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { BugService } from '../../services/bug.service';
import { Bug } from '../../models/bug.model';

@Component({
  selector: 'app-bug-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h1 class="page-title">{{ isEdit ? 'Edit Issue' : 'New Issue' }}</h1>
          <p class="page-subtitle" *ngIf="isEdit">{{ bugId }}</p>
        </div>
        <a routerLink="/bugs" class="btn-ghost">← Back to Issues</a>
      </div>

      <div class="form-card">
        <form [formGroup]="bugForm" (ngSubmit)="onSubmit()">
          <div class="form-grid">

            <!-- Title -->
            <div class="form-group full-width">
              <label class="form-label">Title <span class="required">*</span></label>
              <input class="form-input" type="text" formControlName="title"
                placeholder="Short, descriptive summary of the issue" />
              <span class="form-error" *ngIf="bugForm.get('title')?.invalid && bugForm.get('title')?.touched">
                Title is required
              </span>
            </div>

            <!-- Type & Priority -->
            <div class="form-group">
              <label class="form-label">Type</label>
              <select class="form-select" formControlName="type">
                <option value="bug">🐛 Bug</option>
                <option value="feature">✨ Feature</option>
                <option value="improvement">⬆ Improvement</option>
                <option value="task">☑ Task</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Priority <span class="required">*</span></label>
              <select class="form-select" formControlName="priority">
                <option value="critical">🔴 Critical</option>
                <option value="high">🟠 High</option>
                <option value="medium">🟡 Medium</option>
                <option value="low">🟢 Low</option>
              </select>
            </div>

            <!-- Severity & Status -->
            <div class="form-group">
              <label class="form-label">Severity</label>
              <select class="form-select" formControlName="severity">
                <option value="blocker">Blocker</option>
                <option value="major">Major</option>
                <option value="minor">Minor</option>
                <option value="trivial">Trivial</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Status</label>
              <select class="form-select" formControlName="status">
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <!-- Project & Environment -->
            <div class="form-group">
              <label class="form-label">Project <span class="required">*</span></label>
              <select class="form-select" formControlName="project">
                <option value="">Select project...</option>
                <option value="CheckPlus">CheckPlus</option>
                <option value="IDP Health">IDP Health</option>
                <option value="Obras">Obras</option>
              </select>
              <span class="form-error" *ngIf="bugForm.get('project')?.invalid && bugForm.get('project')?.touched">
                Project is required
              </span>
            </div>

            <div class="form-group">
              <label class="form-label">Environment</label>
              <select class="form-select" formControlName="environment">
                <option value="">Select...</option>
                <option value="Production">Production</option>
                <option value="Staging">Staging</option>
                <option value="Development">Development</option>
                <option value="N/A">N/A</option>
              </select>
            </div>

            <!-- Assignee & Browser -->
            <div class="form-group">
              <label class="form-label">Assignee</label>
              <input class="form-input" type="text" formControlName="assignee" placeholder="Assigned to..." />
            </div>

            <div class="form-group">
              <label class="form-label">Browser</label>
              <input class="form-input" type="text" formControlName="browser" placeholder="e.g. Chrome 120, Safari 17" />
            </div>

            <!-- Description -->
            <div class="form-group full-width">
              <label class="form-label">Description <span class="required">*</span></label>
              <textarea class="form-input" rows="4" formControlName="description"
                placeholder="Describe the issue in detail..."></textarea>
              <span class="form-error" *ngIf="bugForm.get('description')?.invalid && bugForm.get('description')?.touched">
                Description is required
              </span>
            </div>

            <!-- Steps to Reproduce -->
            <div class="form-group full-width">
              <label class="form-label">Steps to Reproduce</label>
              <textarea class="form-input" rows="4" formControlName="stepsToReproduce"
                placeholder="1. Go to...\n2. Click on...\n3. Observe..."></textarea>
            </div>

            <!-- Expected / Actual -->
            <div class="form-group">
              <label class="form-label">Expected Result</label>
              <textarea class="form-input" rows="3" formControlName="expectedResult"
                placeholder="What should happen?"></textarea>
            </div>

            <div class="form-group">
              <label class="form-label">Actual Result</label>
              <textarea class="form-input" rows="3" formControlName="actualResult"
                placeholder="What actually happens?"></textarea>
            </div>

            <!-- Tags -->
            <div class="form-group full-width">
              <label class="form-label">Tags</label>
              <input class="form-input" type="text" formControlName="tagsInput"
                placeholder="Comma-separated: login, mobile, api" />
              <span class="form-hint">Separate tags with commas</span>
            </div>

          </div>

          <!-- Actions -->
          <div class="form-actions">
            <a routerLink="/bugs" class="btn-ghost">Cancel</a>
            <button type="submit" class="btn-primary" [disabled]="bugForm.invalid">
              {{ isEdit ? 'Save Changes' : 'Create Issue' }}
            </button>
          </div>

        </form>
      </div>
    </div>
  `
})
export class BugFormComponent implements OnInit {
  bugForm!: FormGroup;
  isEdit = false;
  bugId = '';

  constructor(
    private fb: FormBuilder,
    private bugService: BugService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.bugForm = this.fb.group({
      title: ['', Validators.required],
      type: ['bug'],
      priority: ['medium', Validators.required],
      severity: ['minor'],
      status: ['open'],
      project: ['', Validators.required],
      environment: [''],
      assignee: ['Unassigned'],
      browser: [''],
      description: ['', Validators.required],
      stepsToReproduce: [''],
      expectedResult: [''],
      actualResult: [''],
      tagsInput: ['']
    });

    this.bugId = this.route.snapshot.params['id'];
    if (this.bugId) {
      this.isEdit = true;
      this.bugService.getById(this.bugId).subscribe(bug => {
        if (bug) {
          this.bugForm.patchValue({
            ...bug,
            tagsInput: bug.tags.join(', ')
          });
        }
      });
    }
  }

  onSubmit() {
    if (this.bugForm.invalid) { this.bugForm.markAllAsTouched(); return; }

    const value = this.bugForm.value;
    const tags = value.tagsInput
      ? value.tagsInput.split(',').map((t: string) => t.trim()).filter(Boolean)
      : [];

    const data = { ...value, tags };
    delete data.tagsInput;

    if (this.isEdit) {
      this.bugService.update(this.bugId, data);
      this.router.navigate(['/bugs', this.bugId]);
    } else {
      const bug = this.bugService.create(data);
      this.router.navigate(['/bugs', bug.id]);
    }
  }
}
