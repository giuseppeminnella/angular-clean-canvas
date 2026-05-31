import { Component, signal } from '@angular/core';
import { AccordionComponent } from './accordion/accordion.component';

@Component({
  selector: 'app-root',
  imports: [AccordionComponent],
  template: `
    <header class="app-header">
      <div class="container header-content">
        <h1 class="logo">Angular Canvas Playground 🎨</h1>
        <p class="subtitle">A clean canvas for component generation & accessibility validation</p>
      </div>
    </header>

    <div class="container layout-grid">
      <aside class="sidebar" aria-label="Documentation & Controls">
        <div class="card">
          <h2>About Canvas</h2>
          <p>This is a library-free, lightweight playground designed to evaluate AI-generated components in a real Angular context.</p>
        </div>

        <div class="card">
          <h2>Evaluation Checklist</h2>
          <ul class="checklist">
            <li><span class="badge badge-success">✓</span> Strictly Semantic HTML</li>
            <li><span class="badge badge-warning">!</span> WAI-ARIA Role Compliance</li>
            <li><span class="badge badge-warning">!</span> Keyboard Focus Routing</li>
            <li><span class="badge">i</span> Container Responsiveness</li>
          </ul>
        </div>
      </aside>

      <main class="main-content">
        <section class="playground-section" aria-labelledby="playground-title">
          <header class="section-header">
            <h2 id="playground-title">Component Playground</h2>
            <p>The generated component below will be tested for keyboard interaction, accessibility audits (axe), and responsive viewport constraints.</p>
          </header>

          <article class="canvas-panel">
            <app-accordion></app-accordion>
          </article>
        </section>

        <section class="playground-section" aria-labelledby="specs-title">
          <header class="section-header">
            <h3 id="specs-title">WAI-ARIA Specifications for Accordion</h3>
          </header>
          <div class="specs-grid">
            <div class="spec-card">
              <h4>Role Patterns</h4>
              <code>[role="region"]</code>, <code>[aria-expanded]</code>, and <code>[aria-controls]</code> linking headers and panels.
            </div>
            <div class="spec-card">
              <h4>Keys Supported</h4>
              <code>Enter</code> / <code>Space</code> to toggle, <code>ArrowDown</code> / <code>ArrowUp</code> to move focus, <code>Home</code> / <code>End</code> to navigate.
            </div>
          </div>
        </section>
      </main>
    </div>

    <footer class="app-footer">
      <div class="container footer-content">
        <p>&copy; 2026 NoWorries AI Quality Gate system.</p>
      </div>
    </footer>
  `,
  styles: [`
    /* Scoped styles mimicking a clean, modern framework-free style guide */
    :host {
      display: block;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      color: #1f2937;
      background-color: #f3f4f6;
      line-height: 1.5;
    }

    .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem;
      box-sizing: border-box;
    }

    .app-header {
      background: linear-gradient(135deg, #1e3a8a, #3b82f6);
      color: #ffffff;
      padding: 2.5rem 0;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .logo {
      margin: 0;
      font-size: 2rem;
      font-weight: 800;
      letter-spacing: -0.025em;
    }

    .subtitle {
      margin: 0.5rem 0 0 0;
      font-size: 1.1rem;
      opacity: 0.9;
    }

    .layout-grid {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: 2rem;
      margin-top: 2rem;
      margin-bottom: 2rem;
      flex-grow: 1;
    }

    @media (max-width: 768px) {
      .layout-grid {
        grid-template-columns: 1fr;
      }
    }

    .sidebar {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .card {
      background: #ffffff;
      padding: 1.5rem;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      border: 1px solid #e5e7eb;
    }

    .card h2 {
      margin-top: 0;
      font-size: 1.25rem;
      border-bottom: 2px solid #f3f4f6;
      padding-bottom: 0.5rem;
    }

    .checklist {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .checklist li {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: #e5e7eb;
      font-size: 0.75rem;
      font-weight: bold;
    }

    .badge-success {
      background: #d1fae5;
      color: #065f46;
    }

    .badge-warning {
      background: #fef3c7;
      color: #92400e;
    }

    .main-content {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .playground-section {
      background: #ffffff;
      padding: 2rem;
      border-radius: 0.5rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      border: 1px solid #e5e7eb;
    }

    .section-header {
      margin-bottom: 1.5rem;
      border-bottom: 1px solid #e5e7eb;
      padding-bottom: 1rem;
    }

    .section-header h2, .section-header h3 {
      margin: 0;
      font-size: 1.5rem;
    }

    .section-header p {
      margin: 0.5rem 0 0 0;
      color: #6b7280;
    }

    .canvas-panel {
      border: 1px solid #e5e7eb;
      border-radius: 0.375rem;
      padding: 1.5rem;
      background: #fafafa;
    }

    .specs-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    @media (max-width: 600px) {
      .specs-grid {
        grid-template-columns: 1fr;
      }
    }

    .spec-card {
      background: #f9fafb;
      padding: 1rem;
      border-radius: 0.375rem;
      border: 1px dashed #e5e7eb;
    }

    .spec-card h4 {
      margin: 0 0 0.5rem 0;
      color: #374151;
    }

    .app-footer {
      background: #1f2937;
      color: #9ca3af;
      padding: 1.5rem 0;
      text-align: center;
      margin-top: auto;
    }

    .app-footer p {
      margin: 0;
    }
  `]
})
export class App {}
