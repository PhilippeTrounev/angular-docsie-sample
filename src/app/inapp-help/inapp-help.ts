import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-inapp-help',
  standalone: true,
  imports: [],
  templateUrl: './inapp-help.html',
  styleUrl: './inapp-help.css',
})
export class InappHelp implements OnInit, OnDestroy {
  private script: HTMLScriptElement | null = null;

  ngOnInit() {
    // Load in-app help script
    this.script = document.createElement('script');
    this.script.async = true;
    this.script.src = 'https://lib.docsie.io/inapp/current/service.js';
    this.script.setAttribute(
      'data-docsie-inapp',
      'deploykey:help_center_di3sLV7rJwx3RynsXGee,selfInit:true,search:true,tours:true,support:false,language:primary,version:primary'
    );
    document.body.appendChild(this.script);
  }

  ngOnDestroy() {
    // Cleanup on component destroy
    if (this.script && this.script.parentNode) {
      this.script.parentNode.removeChild(this.script);
    }

    // Cleanup Docsie widget
    const win = window as any;
    if (win.Docsie && win.Docsie.cleanup) {
      win.Docsie.cleanup();
    }
  }
}
