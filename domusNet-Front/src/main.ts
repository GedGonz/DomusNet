import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { TranslateService } from '@ngx-translate/core';

registerLocaleData(localeEs);


export function appInitializerFactory(translate: TranslateService) {
  return () => {
    return new Promise<void>((resolve) => {
      // Establece el idioma por defecto aquí
      translate.setDefaultLang('es');
      // Usa el idioma y carga el archivo JSON
      translate.use('es').subscribe(() => {
        resolve();
      });
    });
  };
}


// Save original method
// const originalAddEventListener = EventTarget.prototype.addEventListener;

// // Override
// EventTarget.prototype.addEventListener = function (
//   type: string,
//   listener: EventListenerOrEventListenerObject,
//   options?: boolean | AddEventListenerOptions
// ) {
//   // Force passive: false for specific events
//   const needsPassiveFalse = ['touchstart', 'touchmove', 'wheel'].includes(type);

//   if (needsPassiveFalse) {
//     if (typeof options === 'boolean' || options === undefined) {
//       options = { passive: false };
//     } else if (typeof options === 'object') {
//       options.passive = false;
//     }
//   }

//   return originalAddEventListener.call(this, type, listener, options);
// };

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
