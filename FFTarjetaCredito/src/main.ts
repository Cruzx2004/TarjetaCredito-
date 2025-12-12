import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';
import { App } from './app/app';

bootstrapApplication(App, {
  providers: [
    provideAnimations(),
    provideToastr()
  ]
}).catch(err => console.error(err));
  

