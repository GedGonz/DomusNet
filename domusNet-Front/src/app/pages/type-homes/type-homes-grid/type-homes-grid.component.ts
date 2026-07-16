import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { TypeHomesApiService } from '@core/type-homes/type-homes-api.service';
import { TypeHome } from '@core/type-homes/type-home.models';

@Component({
  selector: 'app-type-homes-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBreadcrumbComponent, ButtonComponent],
  templateUrl: './type-homes-grid.component.html',
})
export class TypeHomesGridComponent implements OnInit {
  typeHomes: TypeHome[] = [];
  loading = false;
  errorMessage = '';
  pageNumber = 0;
  pageSize = 10;
  totalElements = 0;
  readonly Math = Math;

  constructor(
    private readonly typeHomesApi: TypeHomesApiService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(page = 0): void {
    this.loading = true;
    this.errorMessage = '';

    this.typeHomesApi.getPage(page, this.pageSize).subscribe({
      next: (response) => {
        this.typeHomes = response.content;
        this.pageNumber = response.pageNumber;
        this.pageSize = response.pageSize;
        this.totalElements = response.totalElements;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible obtener los tipos de vivienda.';
        this.typeHomes = [];
        this.loading = false;
      },
    });
  }

  onCreate(): void {
    this.router.navigate(['/type-homes/new']);
  }

  onEdit(typeHome: TypeHome): void {
    this.router.navigate([`/type-homes/${typeHome.id}/edit`]);
  }

  onDelete(typeHome: TypeHome): void {
    const confirmed = window.confirm(`¿Deseas eliminar el tipo de vivienda "${typeHome.name}"?`);
    if (!confirmed) {
      return;
    }

    this.loading = true;
    this.typeHomesApi.delete(typeHome.id).subscribe({
      next: () => {
        this.loadPage(this.pageNumber);
      },
      error: () => {
        this.errorMessage = 'No fue posible eliminar el tipo de vivienda';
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