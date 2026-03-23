# 🐛 QA Bug Tracker

A professional **JIRA-inspired issue management app** built with **Angular 17**. Designed to showcase real QA workflow knowledge: issue creation, status tracking, priority management, filtering, and activity comments.

> Built by [Jhon Carlos Acevedo Mendoza](https://www.linkedin.com/in/jhon-carlos-acevedo-mendoza/) — QA Analyst with hands-on experience in JIRA, test management, and SaaS platforms.

---

## 🎯 Features

| Feature | Description |
|---------|-------------|
| **Dashboard** | Stats overview, priority breakdown bars, recent issues list |
| **Issue List** | Searchable, filterable table with status, priority, project filters |
| **Issue Detail** | Full issue view with expected/actual results, tags, status update, comments |
| **Create / Edit** | Full reactive form with validation for all issue fields |
| **Status Management** | One-click status transitions: Open → In Progress → Resolved → Closed |
| **Comments** | Activity log with inline comment form per issue |
| **Persistence** | Data saved to localStorage — survives page refresh |
| **Seed Data** | 7 pre-loaded realistic issues from real-world projects |
| **Responsive** | Works on desktop, tablet and mobile |

---

## 🖥️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Angular | 17 | Framework (Standalone Components) |
| TypeScript | 5.2 | Language |
| RxJS | 7.8 | State management with BehaviorSubject |
| Angular Router | 17 | SPA routing |
| Reactive Forms | — | Form validation |
| localStorage | — | Client-side persistence (no backend needed) |

---

## 📁 Project Structure

```
src/app/
├── models/
│   └── bug.model.ts            # Bug, BugComment, BugStats interfaces + types
├── services/
│   └── bug.service.ts          # CRUD, filtering, stats, localStorage, seed data
├── components/
│   ├── navbar/                 # Top navigation with active route detection
│   ├── dashboard/              # Stats cards, priority bars, recent issues
│   ├── bug-list/               # Filterable table with search
│   ├── bug-form/               # Create & Edit form (reactive forms + validation)
│   └── bug-detail/             # Full detail view with comments & status update
├── app.routes.ts               # Route definitions
├── app.config.ts               # App providers (router, animations)
└── app.component.ts            # Root shell component
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Angular CLI 17+

```bash
npm install -g @angular/cli
```

### Install & Run

```bash
# Clone the repo
git clone https://github.com/your-username/qa-bug-tracker.git
cd qa-bug-tracker

# Install dependencies
npm install

# Start development server
npm start

# App runs at http://localhost:4200
```

### Build for production
```bash
npm run build:prod
# Output in dist/qa-bug-tracker/
```

---

## 📊 Issue Model

```typescript
interface Bug {
  id: string;           // Auto-generated: BUG-001, BUG-002...
  title: string;
  description: string;
  stepsToReproduce: string;
  expectedResult: string;
  actualResult: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'critical' | 'high' | 'medium' | 'low';
  severity: 'blocker' | 'major' | 'minor' | 'trivial';
  type: 'bug' | 'feature' | 'improvement' | 'task';
  project: string;
  assignee: string;
  reporter: string;
  environment: string;
  browser: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  comments: BugComment[];
}
```

---

## 🧠 Angular Concepts Demonstrated

- ✅ **Standalone Components** (Angular 17 pattern)
- ✅ **Reactive Forms** with validators and `markAllAsTouched()`
- ✅ **RxJS BehaviorSubject** for reactive state
- ✅ **Async pipe** for template subscriptions
- ✅ **Router** with params, query params and `RouterLinkActive`
- ✅ **OnInit lifecycle hook** for data loading
- ✅ **Two-way binding** with `[(ngModel)]`
- ✅ **Structural directives**: `*ngFor`, `*ngIf`, `*ngIf else`
- ✅ **Services** with `providedIn: 'root'`
- ✅ **Observable composition** with `pipe` and `map`

---

## 📄 License

MIT © [Jhon Carlos Acevedo Mendoza](https://www.linkedin.com/in/jhon-carlos-acevedo-mendoza/)
