import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

export interface BreadcrumbItem {
  label: string;
  link: string;
}

@Component({
  selector: 'app-page-breadcrumb',
  imports: [RouterModule],
  templateUrl: './page-breadcrumb.component.html',
  styles: ``,
})
export class PageBreadcrumbComponent {
  /** Texto del último segmento (página actual, sin enlace). */
  @Input() pageTitle = '';
  /** Segmentos intermedios, p. ej. [{ label: 'Parámetros', link: '/parameters' }]. */
  @Input() intermediateCrumbs: BreadcrumbItem[] = [];
}
