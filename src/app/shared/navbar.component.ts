import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-logo">
          <a routerLink="/home">MultiPark</a>
        </div>
        <ul class="nav-menu">
          <li><a routerLink="/home" routerLinkActive="active">Home</a></li>
          <li><a routerLink="/about" routerLinkActive="active">About</a></li>
          <li><a routerLink="/projects" routerLinkActive="active">Projects</a></li>
          <li><a routerLink="/contact" routerLinkActive="active">Contact</a></li>
        </ul>
        <div class="nav-toggle">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  `,
  styles: [
    `
      .navbar {
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        position: fixed;
        top: 0;
        width: 100%;
        z-index: 1000;
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
      }
      .nav-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 1rem 2rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .nav-logo a {
        font-size: 1.8rem;
        font-weight: bold;
        color: #2563eb;
        text-decoration: none;
      }
      .nav-menu {
        display: flex;
        list-style: none;
        gap: 2rem;
        margin: 0;
        padding: 0;
      }
      .nav-menu a {
        text-decoration: none;
        color: #374151;
        font-weight: 500;
        padding: 0.5rem 1rem;
        border-radius: 8px;
        transition: all 0.3s ease;
      }
      .nav-menu a:hover,
      .nav-menu a.active {
        background: linear-gradient(135deg, #2563eb, #1d4ed8);
        color: white;
      }
      .nav-toggle {
        display: none;
        flex-direction: column;
        cursor: pointer;
      }
      .nav-toggle span {
        width: 25px;
        height: 3px;
        background: #2563eb;
        margin: 3px 0;
        transition: 0.3s;
      }

      @media (max-width: 768px) {
        .nav-menu {
          display: none;
        }
        .nav-toggle {
          display: flex;
        }
      }
    `,
  ],
})
export class NavbarComponent {}
