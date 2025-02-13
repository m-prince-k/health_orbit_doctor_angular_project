import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import * as Sentry from "@sentry/angular";
import { environment } from './environments/environment';

Sentry.init({
  dsn: "https://6beca966e4035d38d811cb7ed9e4c6f8@o4508776985460736.ingest.de.sentry.io/4508777038086224",
  // This enables automatic instrumentation (highly recommended),
  // but is not necessary for purely manual usage
  // If you only want to use custom instrumentation:
  // * Remove the BrowserTracing integration
  // * add Sentry.addTracingExtensions() above your Sentry.init() call
  integrations: [Sentry.browserTracingIntegration(),Sentry.replayIntegration()],

  // We recommend adjusting this value in production, or using tracesSampler
  // for finer control
  tracesSampleRate: 1.0,
  debug: false,
  environment: environment.production ? 'production' : 'development',

  // Set tracePropagationTargets to control for which URLs distributed tracing should be enabled
  tracePropagationTargets: [environment.url],
});

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.log(err));

