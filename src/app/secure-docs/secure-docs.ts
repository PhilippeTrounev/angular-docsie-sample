import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-secure-docs',
  standalone: true,
  imports: [],
  templateUrl: './secure-docs.html',
  styleUrl: './secure-docs.css',
})
export class SecureDocs implements OnInit, OnDestroy {
  private link: HTMLLinkElement | null = null;
  private script: HTMLScriptElement | null = null;

  ngOnInit() {
    // In production, fetch JWT from your backend API
    // For demo, we'll use empty token to trigger fallback login
    const jwtToken = '';

    // Load Docsie CSS
    this.link = document.createElement('link');
    this.link.rel = 'stylesheet';
    this.link.href = 'https://lib.docsie.io/current/styles/docsie.css';
    document.head.appendChild(this.link);

    // Load Docsie script with JWT
    this.script = document.createElement('script');
    this.script.async = true;
    this.script.src = 'https://lib.docsie.io/current/service.js';

    const config = jwtToken
      ? `docsie_pk_key:deployment_No7ZEhXLoDHoW4RH7,authorizationToken:${jwtToken}`
      : `docsie_pk_key:deployment_No7ZEhXLoDHoW4RH7,authorizationFallbackURL:https://app.docsie.io/enterprise/viewer/login/deployment_No7ZEhXLoDHoW4RH7/?redirect=${encodeURIComponent(window.location.href)}`;

    this.script.setAttribute('data-docsie', config);
    document.body.appendChild(this.script);
  }

  ngOnDestroy() {
    // Cleanup on component destroy
    if (this.link && this.link.parentNode) {
      this.link.parentNode.removeChild(this.link);
    }
    if (this.script && this.script.parentNode) {
      this.script.parentNode.removeChild(this.script);
    }

    const container = document.querySelector('[data-ddsroot]');
    if (container) {
      container.innerHTML = '';
    }
  }
}
