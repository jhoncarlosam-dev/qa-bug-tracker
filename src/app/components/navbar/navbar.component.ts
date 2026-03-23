import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar">
      <div class="navbar-inner">
        <a routerLink="/dashboard" class="brand">
          <span class="brand-icon">⬡</span>
          QA<strong>Tracker</strong>
        </a>
        <div class="nav-links">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            Dashboard
          </a>
          <a routerLink="/bugs" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" class="nav-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>
            All Issues
          </a>
          <a routerLink="/bugs/new" class="nav-btn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            New Issue
          </a>
        </div>
        <button class="menu-toggle" (click)="menuOpen = !menuOpen">☰</button>
      </div>
      <div class="mobile-menu" [class.open]="menuOpen" (click)="menuOpen=false">
        <a routerLink="/dashboard" class="mobile-link">Dashboard</a>
        <a routerLink="/bugs" class="mobile-link">All Issues</a>
        <a routerLink="/bugs/new" class="mobile-link highlight">+ New Issue</a>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  menuOpen = false;
}
