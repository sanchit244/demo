import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
<footer class="footer">
  <div class="footer-container">
    <div class="footer-section">
      <h3>MultiPark</h3>
      <p>India's leading multilayer car parking system provider. Solving urban parking challenges with innovative automated solutions.</p>
      <div class="social-links">
        <a href="#" aria-label="WhatsApp">📱</a>
        <a href="#" aria-label="Phone">📞</a>
        <a href="#" aria-label="Email">✉️</a>
      </div>
    </div>
    <div class="footer-section">
      <h4>Quick Links</h4>
      <ul>
        <li><a routerLink="/home">Home</a></li>
        <li><a routerLink="/about">About</a></li>
        <li><a routerLink="/projects">Projects</a></li>
        <li><a routerLink="/contact">Contact</a></li>
      </ul>
    </div>
    <div class="footer-section">
      <h4>Contact Info</h4>
      <p>📞 +91 99999 99999<br>
         📧 info@multipark.in<br>
         📍 Maharashtra, India</p>
    </div>
    <div class="footer-section">
      <h4>Services</h4>
      <ul>
        <li>Puzzle Parking</li>
        <li>Tower Parking</li>
        <li>Stack Parking</li>
        <li>Rotary Parking</li>
        <li>Installation</li>
        <li>AMC Services</li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p>&copy; 2024 MultiPark. All rights reserved. | Designed for parking excellence.</p>
  </div>
</footer>
  `,
  styles: [`
.footer {
  background: #1f2937;
  color: white;
  margin-top: 5rem;
}
.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}
.footer-section h3,
.footer-section h4 {
  color: #2563eb;
  margin-bottom: 1rem;
}
.footer-section p,
.footer-section ul {
  opacity: 0.9;
  line-height: 1.6;
}
.footer-section ul {
  list-style: none;
  padding: 0;
}
.footer-section a {
  color: #9ca3af;
  text-decoration: none;
  transition: color 0.3s ease;
}
.footer-section a:hover {
  color: #2563eb;
}
.social-links {
  margin-top: 1rem;
  display: flex;
  gap: 1rem;
}
.social-links a {
  font-size: 1.5rem;
}
.footer-bottom {
  border-top: 1px solid #374151;
  text-align: center;
  padding: 1.5rem 2rem;
  opacity: 0.8;
}

@media (max-width: 768px) {
  .footer-container {
    grid-template-columns: 1fr;
    text-align: center;
  }
}
  `]
})
export class FooterComponent { }

