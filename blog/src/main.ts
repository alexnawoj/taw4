import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';
import { appConfig } from './app/app.config';
import { routes } from './app/app.routes';
import { App } from './app/app';

bootstrapApplication(App, {
    providers: [provideRouter(routes, withHashLocation())]
  })
  .catch((err) => console.error(err));
