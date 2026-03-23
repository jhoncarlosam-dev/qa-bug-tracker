import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Bug, BugStats, BugStatus, BugPriority } from '../models/bug.model';

const STORAGE_KEY = 'qa_bug_tracker_bugs';

@Injectable({ providedIn: 'root' })
export class BugService {
  private bugsSubject = new BehaviorSubject<Bug[]>(this.loadFromStorage());
  bugs$ = this.bugsSubject.asObservable();

  // ── SEED DATA ────────────────────────────────────────
  private seedData(): Bug[] {
    const now = new Date();
    const days = (n: number) => new Date(now.getTime() - n * 86400000);

    return [
      {
        id: 'BUG-001',
        title: 'Login form does not validate empty email field',
        description: 'When the user submits the login form with an empty email field, no validation error is shown and the form submits with a 500 server error.',
        stepsToReproduce: '1. Navigate to /login\n2. Leave email field empty\n3. Enter any password\n4. Click "Sign In"',
        expectedResult: 'Validation error message: "Email is required"',
        actualResult: 'Form submits and shows a generic 500 error from the server',
        status: 'open',
        priority: 'critical',
        severity: 'blocker',
        type: 'bug',
        project: 'CheckPlus',
        assignee: 'Carlos Dev',
        reporter: 'Jhon Acevedo',
        environment: 'Production',
        browser: 'Chrome 120',
        tags: ['login', 'validation', 'frontend'],
        createdAt: days(3),
        updatedAt: days(1),
        comments: [
          { id: 'c1', author: 'Carlos Dev', text: 'Reproduced on staging. Fixing now.', createdAt: days(2) }
        ]
      },
      {
        id: 'BUG-002',
        title: 'Dashboard charts not rendering on Safari 17',
        description: 'All chart components on the main dashboard fail to render on Safari 17. A blank white area appears where the charts should be.',
        stepsToReproduce: '1. Open Safari 17\n2. Log into the application\n3. Navigate to Dashboard',
        expectedResult: 'Charts display correctly with data',
        actualResult: 'Charts area is completely blank, no error in console',
        status: 'in-progress',
        priority: 'high',
        severity: 'major',
        type: 'bug',
        project: 'CheckPlus',
        assignee: 'Ana Frontend',
        reporter: 'Jhon Acevedo',
        environment: 'Staging',
        browser: 'Safari 17',
        tags: ['dashboard', 'charts', 'safari', 'cross-browser'],
        createdAt: days(7),
        updatedAt: days(2),
        comments: [
          { id: 'c2', author: 'Ana Frontend', text: 'Issue is with the canvas API. Investigating polyfill.', createdAt: days(4) },
          { id: 'c3', author: 'Jhon Acevedo', text: 'Also confirmed on Safari 16.', createdAt: days(3) }
        ]
      },
      {
        id: 'BUG-003',
        title: 'Patient search returns duplicate results for hyphenated names',
        description: 'The patient search feature in IDP returns duplicate entries when the patient has a hyphenated last name (e.g., "García-López").',
        stepsToReproduce: '1. Go to Patient Search\n2. Type a hyphenated surname\n3. Observe results list',
        expectedResult: 'One result per matching patient',
        actualResult: 'Same patient appears 2-3 times in results',
        status: 'resolved',
        priority: 'high',
        severity: 'major',
        type: 'bug',
        project: 'IDP Health',
        assignee: 'Miguel Backend',
        reporter: 'Jhon Acevedo',
        environment: 'Production',
        browser: 'Firefox 121',
        tags: ['search', 'patient', 'data', 'health'],
        createdAt: days(14),
        updatedAt: days(1),
        resolvedAt: days(1),
        comments: [
          { id: 'c4', author: 'Miguel Backend', text: 'Fixed regex in search query. Deployed to staging.', createdAt: days(3) },
          { id: 'c5', author: 'Jhon Acevedo', text: 'Verified fix on staging. Approved for production.', createdAt: days(2) }
        ]
      },
      {
        id: 'BUG-004',
        title: 'Export to PDF button missing on mobile viewport',
        description: 'The "Export to PDF" button in the reports section is not visible on mobile devices (< 768px width). The button appears to be hidden with CSS.',
        stepsToReproduce: '1. Open any report\n2. Resize browser to mobile (< 768px)\n3. Look for Export PDF button',
        expectedResult: 'Export button visible and accessible on mobile',
        actualResult: 'Button is hidden/not rendered on mobile viewports',
        status: 'open',
        priority: 'medium',
        severity: 'minor',
        type: 'bug',
        project: 'Obras',
        assignee: 'Unassigned',
        reporter: 'Jhon Acevedo',
        environment: 'Production',
        browser: 'Chrome Mobile',
        tags: ['mobile', 'responsive', 'export', 'pdf'],
        createdAt: days(5),
        updatedAt: days(5),
        comments: []
      },
      {
        id: 'BUG-005',
        title: 'Add dark mode support to user preferences',
        description: 'Users have repeatedly requested a dark mode option. This feature should be added to the User Preferences panel and persist across sessions.',
        stepsToReproduce: 'N/A — Feature request',
        expectedResult: 'Toggle in preferences for dark/light mode',
        actualResult: 'Feature does not exist yet',
        status: 'open',
        priority: 'low',
        severity: 'trivial',
        type: 'feature',
        project: 'CheckPlus',
        assignee: 'Ana Frontend',
        reporter: 'Product Team',
        environment: 'N/A',
        browser: 'All',
        tags: ['dark-mode', 'ux', 'preferences', 'feature'],
        createdAt: days(10),
        updatedAt: days(10),
        comments: [
          { id: 'c6', author: 'Product Team', text: 'Confirmed high demand from users in last survey.', createdAt: days(9) }
        ]
      },
      {
        id: 'BUG-006',
        title: 'Session timeout does not redirect to login page',
        description: 'After session expires (30 min inactivity), API calls return 401 but the app does not redirect to the login page. Users see a blank error screen.',
        stepsToReproduce: '1. Log in\n2. Leave app idle for 31+ minutes\n3. Try to navigate or perform any action',
        expectedResult: 'Automatic redirect to /login with "Session expired" message',
        actualResult: 'Blank page with console error: "Unauthorized 401"',
        status: 'in-progress',
        priority: 'high',
        severity: 'major',
        type: 'bug',
        project: 'IDP Health',
        assignee: 'Carlos Dev',
        reporter: 'Jhon Acevedo',
        environment: 'Production',
        browser: 'All browsers',
        tags: ['auth', 'session', 'security', 'ux'],
        createdAt: days(2),
        updatedAt: days(0),
        comments: [
          { id: 'c7', author: 'Carlos Dev', text: 'Adding global HTTP interceptor for 401 handling.', createdAt: days(1) }
        ]
      },
      {
        id: 'BUG-007',
        title: 'Improve loading performance on reports list',
        description: 'The reports list page takes 8-12 seconds to load when there are more than 500 reports. Need to implement pagination or virtual scrolling.',
        stepsToReproduce: '1. Ensure 500+ reports exist\n2. Navigate to Reports > All Reports',
        expectedResult: 'Page loads in under 2 seconds with pagination',
        actualResult: 'Full list loads with 8-12s delay and UI freeze',
        status: 'closed',
        priority: 'medium',
        severity: 'major',
        type: 'improvement',
        project: 'Obras',
        assignee: 'Miguel Backend',
        reporter: 'Jhon Acevedo',
        environment: 'Production',
        browser: 'All',
        tags: ['performance', 'pagination', 'reports'],
        createdAt: days(20),
        updatedAt: days(5),
        resolvedAt: days(5),
        comments: [
          { id: 'c8', author: 'Miguel Backend', text: 'Implemented server-side pagination. 200ms load time now.', createdAt: days(6) },
          { id: 'c9', author: 'Jhon Acevedo', text: 'Verified. Closing ticket.', createdAt: days(5) }
        ]
      }
    ];
  }

  // ── STORAGE ───────────────────────────────────────────
  private loadFromStorage(): Bug[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        const bugs = JSON.parse(data);
        return bugs.map((b: any) => ({
          ...b,
          createdAt: new Date(b.createdAt),
          updatedAt: new Date(b.updatedAt),
          resolvedAt: b.resolvedAt ? new Date(b.resolvedAt) : undefined,
          comments: (b.comments || []).map((c: any) => ({ ...c, createdAt: new Date(c.createdAt) }))
        }));
      }
    } catch {}
    const seed = this.seedData();
    this.saveToStorage(seed);
    return seed;
  }

  private saveToStorage(bugs: Bug[]): void {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(bugs)); } catch {}
  }

  private save(bugs: Bug[]): void {
    this.bugsSubject.next(bugs);
    this.saveToStorage(bugs);
  }

  // ── PUBLIC API ────────────────────────────────────────
  getAll(): Observable<Bug[]> { return this.bugs$; }

  getById(id: string): Observable<Bug | undefined> {
    return this.bugs$.pipe(map(bugs => bugs.find(b => b.id === id)));
  }

  create(data: Partial<Bug>): Bug {
    const bugs = this.bugsSubject.getValue();
    const id = `BUG-${String(bugs.length + 1).padStart(3, '0')}`;
    const now = new Date();
    const bug: Bug = {
      id,
      title: data.title || '',
      description: data.description || '',
      stepsToReproduce: data.stepsToReproduce || '',
      expectedResult: data.expectedResult || '',
      actualResult: data.actualResult || '',
      status: data.status || 'open',
      priority: data.priority || 'medium',
      severity: data.severity || 'minor',
      type: data.type || 'bug',
      project: data.project || '',
      assignee: data.assignee || 'Unassigned',
      reporter: data.reporter || 'Jhon Acevedo',
      environment: data.environment || '',
      browser: data.browser || '',
      tags: data.tags || [],
      createdAt: now,
      updatedAt: now,
      comments: []
    };
    this.save([...bugs, bug]);
    return bug;
  }

  update(id: string, changes: Partial<Bug>): void {
    const bugs = this.bugsSubject.getValue().map(b =>
      b.id === id ? { ...b, ...changes, updatedAt: new Date() } : b
    );
    this.save(bugs);
  }

  delete(id: string): void {
    this.save(this.bugsSubject.getValue().filter(b => b.id !== id));
  }

  addComment(bugId: string, text: string, author = 'Jhon Acevedo'): void {
    const bugs = this.bugsSubject.getValue().map(b => {
      if (b.id !== bugId) return b;
      const comment = {
        id: `c${Date.now()}`,
        author,
        text,
        createdAt: new Date()
      };
      return { ...b, comments: [...b.comments, comment], updatedAt: new Date() };
    });
    this.save(bugs);
  }

  updateStatus(id: string, status: BugStatus): void {
    const changes: Partial<Bug> = { status };
    if (status === 'resolved') changes.resolvedAt = new Date();
    this.update(id, changes);
  }

  getStats(): Observable<BugStats> {
    return this.bugs$.pipe(map(bugs => ({
      total: bugs.length,
      open: bugs.filter(b => b.status === 'open').length,
      inProgress: bugs.filter(b => b.status === 'in-progress').length,
      resolved: bugs.filter(b => b.status === 'resolved').length,
      closed: bugs.filter(b => b.status === 'closed').length,
      critical: bugs.filter(b => b.priority === 'critical').length,
      high: bugs.filter(b => b.priority === 'high').length,
      medium: bugs.filter(b => b.priority === 'medium').length,
      low: bugs.filter(b => b.priority === 'low').length
    })));
  }

  resetToSeed(): void {
    const seed = this.seedData();
    this.save(seed);
  }
}
