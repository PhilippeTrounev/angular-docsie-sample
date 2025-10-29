import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-public-docs',
  standalone: true,
  imports: [],
  templateUrl: './public-docs.html',
  styleUrl: './public-docs.css',
})
export class PublicDocs implements OnInit, OnDestroy {
  private link: HTMLLinkElement | null = null;
  private script: HTMLScriptElement | null = null;

  ngOnInit() {
    // Load Docsie CSS
    this.link = document.createElement('link');
    this.link.rel = 'stylesheet';
    this.link.href = 'https://lib.docsie.io/current/styles/docsie.css';
    document.head.appendChild(this.link);

    // Load Docsie script
    this.script = document.createElement('script');
    this.script.async = true;
    this.script.src = 'https://lib.docsie.io/current/service.js';
    this.script.setAttribute('data-docsie', 'docsie_pk_key:deployment_EFk3AIigMh599HRk6');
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
