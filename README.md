# Docsie Angular Integration Examples

Sample Angular application demonstrating how to integrate [Docsie](https://help.docsie.io) documentation platform into your Angular projects. This example showcases three integration patterns: public documentation, secured documentation with JWT authentication, and in-app help widget.

## 🚀 Features

- **Public Documentation**: Embed public documentation portals with deployment keys
- **Secured Documentation**: JWT-based authentication for private documentation
- **In-App Help**: Interactive help widget with search, tours, and knowledge base
- **Angular 20**: Built with latest Angular standalone components
- **TypeScript**: Full type safety with Angular's component lifecycle

## 📋 Prerequisites

- Node.js 18+ and npm
- Angular CLI 20+
- A Docsie account ([sign up here](https://app.docsie.io/signup/))

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/PhilippeTrounev/angular-docsie-sample.git
cd angular-docsie-sample

# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:4200](http://localhost:4200) to view the examples.

## 📚 Examples Included

### 1. Public Documentation (`/public-docs`)

Demonstrates embedding public Docsie documentation using a deployment key.

```typescript
import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-public-docs',
  standalone: true,
  templateUrl: './public-docs.html',
})
export class PublicDocs implements OnInit, OnDestroy {
  private link: HTMLLinkElement | null = null;
  private script: HTMLScriptElement | null = null;

  ngOnInit() {
    this.link = document.createElement('link');
    this.link.rel = 'stylesheet';
    this.link.href = 'https://lib.docsie.io/current/styles/docsie.css';
    document.head.appendChild(this.link);

    this.script = document.createElement('script');
    this.script.async = true;
    this.script.src = 'https://lib.docsie.io/current/service.js';
    this.script.setAttribute('data-docsie', 'docsie_pk_key:YOUR_DEPLOYMENT_KEY');
    document.body.appendChild(this.script);
  }

  ngOnDestroy() {
    if (this.link?.parentNode) this.link.parentNode.removeChild(this.link);
    if (this.script?.parentNode) this.script.parentNode.removeChild(this.script);

    const container = document.querySelector('[data-ddsroot]');
    if (container) container.innerHTML = '';
  }
}
```

### 2. Secured Documentation (`/secure-docs`)

Shows how to implement JWT-based authentication for private documentation portals.

```typescript
ngOnInit() {
  // Fetch JWT from your backend API
  const jwtToken = ''; // Get from your auth service

  const config = jwtToken
    ? `docsie_pk_key:YOUR_DEPLOYMENT_KEY,authorizationToken:${jwtToken}`
    : `docsie_pk_key:YOUR_DEPLOYMENT_KEY,authorizationFallbackURL:https://your-app.com/login`;

  this.script.setAttribute('data-docsie', config);
  document.body.appendChild(this.script);
}
```

### 3. In-App Help (`/inapp-help`)

Integrates Docsie's in-app help widget with contextual search and guided tours.

```typescript
ngOnInit() {
  this.script = document.createElement('script');
  this.script.async = true;
  this.script.src = 'https://lib.docsie.io/inapp/current/service.js';
  this.script.setAttribute(
    'data-docsie-inapp',
    'deploykey:YOUR_HELP_CENTER_KEY,selfInit:true,search:true,tours:true'
  );
  document.body.appendChild(this.script);
}

ngOnDestroy() {
  if (this.script?.parentNode) {
    this.script.parentNode.removeChild(this.script);
  }

  // Cleanup Docsie widget
  const win = window as any;
  if (win.Docsie && win.Docsie.cleanup) {
    win.Docsie.cleanup();
  }
}
```

## 🔑 Configuration

Replace the placeholder keys in the components:

- `YOUR_DEPLOYMENT_KEY`: Get from Docsie Dashboard → Deployments
- `YOUR_HELP_CENTER_KEY`: Get from Docsie Dashboard → In-App Help

## 🏗️ Project Structure

```
src/
├── app/
│   ├── public-docs/         # Public documentation example
│   ├── secure-docs/         # Secured documentation example
│   ├── inapp-help/          # In-app help widget example
│   ├── app.routes.ts        # Angular routing configuration
│   ├── app.html             # Root template with navigation
│   └── app.ts               # Root component
├── index.html               # Entry HTML
└── main.ts                  # Application bootstrap
```

## 📖 Documentation

- [Docsie Documentation](https://help.docsie.io)
- [Docsie API Reference](https://help.docsie.io/api)
- [Angular Integration Guide](https://help.docsie.io/integrations/angular)

## 🌟 Key Features of Docsie

- **Multi-Version Documentation**: Manage multiple product versions simultaneously
- **Multi-Language Support**: Built-in internationalization for global teams
- **Real-Time Collaboration**: Work together on documentation with your team
- **Git Integration**: Sync with GitHub, GitLab, or Bitbucket
- **Analytics**: Track documentation usage and identify gaps
- **JWT Authentication**: Secure private documentation for enterprise users
- **In-App Help**: Contextual help system embedded in your application

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📄 License

MIT License - feel free to use this example in your projects.

## 🔗 Resources

- [Docsie Website](https://www.docsie.io)
- [Docsie Help Center](https://help.docsie.io)
- [Sign Up for Docsie](https://app.docsie.io/signup/)
- [Angular Documentation](https://angular.dev)

## 💬 Support

- Email: support@docsie.io
- Documentation: https://help.docsie.io
- Community: [Docsie Community Forum](https://community.docsie.io)

---

Built with ❤️ using [Angular](https://angular.dev) and [Docsie](https://www.docsie.io)
