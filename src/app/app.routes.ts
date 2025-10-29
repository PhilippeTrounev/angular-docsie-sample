import { Routes } from '@angular/router';
import { PublicDocs } from './public-docs/public-docs';
import { SecureDocs } from './secure-docs/secure-docs';
import { InappHelp } from './inapp-help/inapp-help';

export const routes: Routes = [
  { path: '', redirectTo: '/public-docs', pathMatch: 'full' },
  { path: 'public-docs', component: PublicDocs },
  { path: 'secure-docs', component: SecureDocs },
  { path: 'inapp-help', component: InappHelp },
];
