import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-module-placeholder',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
    <div class="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <h1 class="text-xl font-semibold text-gray-900 dark:text-white">
        {{ titleKey() | translate }}
      </h1>
      <p class="mt-3 text-gray-600 dark:text-gray-400">
        {{ 'nav.placeholderHint' | translate }}
      </p>
    </div>
  `,
})
export class ModulePlaceholderComponent {
  private readonly route = inject(ActivatedRoute);

  readonly titleKey = toSignal(
    this.route.data.pipe(
      map((d) => (d['titleKey'] as string | undefined) ?? 'nav.placeholder')
    ),
    {
      initialValue:
        (this.route.snapshot.data['titleKey'] as string | undefined) ?? 'nav.placeholder',
    }
  );
}
