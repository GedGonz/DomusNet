import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { ParametersApiService } from '@core/parameters/parameters-api.service';
import { Parameter } from '@core/parameters/parameter.models';

@Component({
  selector: 'app-parameters-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBreadcrumbComponent, ButtonComponent],
  templateUrl: './parameters-grid.component.html',
})
export class ParametersGridComponent implements OnInit {
  parameters: Parameter[] = [];
  loading = false;
  errorMessage = '';
  pageNumber = 0;
  pageSize = 10;
  totalElements = 0;

  constructor(
    private readonly parametersApi: ParametersApiService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(page = 0): void {
    this.loading = true;
    this.errorMessage = '';

    this.parametersApi.getPage(page, this.pageSize).subscribe({
      next: (response) => {
        this.parameters = response.content;
        this.pageNumber = response.pageNumber;
        this.pageSize = response.pageSize;
        this.totalElements = response.totalElements;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible obtener los parámetros.';
        this.parameters = [];
        this.loading = false;
      },
    });
  }

  onCreate(): void {
    this.router.navigate(['/parameters/new']);
  }

  onEdit(parameter: Parameter): void {
    this.router.navigate([`/parameters/${parameter.id}/edit`]);
  }

  onDelete(parameter: Parameter): void {
    const confirmed = window.confirm(`¿Deseas eliminar el parámetro "${parameter.concept}"?`);
    if (!confirmed) {
      return;
    }

    this.loading = true;
    this.parametersApi.delete(parameter.id).subscribe({
      next: () => {
        this.loadPage(this.pageNumber);
      },
      error: () => {
        this.errorMessage = 'No fue posible eliminar el parámetro';
        this.loading = false;
      },
    });
  }

  get totalPages(): number {
    if (this.pageSize === 0) {
      return 0;
    }
    return Math.ceil(this.totalElements / this.pageSize);
  }

  get isFirstPage(): boolean {
    return this.pageNumber === 0;
  }

  get isLastPage(): boolean {
    return this.pageNumber + 1 >= this.totalPages;
  }

  goToPrevious(): void {
    if (!this.isFirstPage) {
      this.loadPage(this.pageNumber - 1);
    }
  }

  goToNext(): void {
    if (!this.isLastPage) {
      this.loadPage(this.pageNumber + 1);
    }
  }
}
