import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { HomesApiService } from '@core/homes/homes-api.service';
import { Home } from '@core/homes/home.models';

@Component({
  selector: 'app-homes-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBreadcrumbComponent, ButtonComponent],
  templateUrl: './homes-grid.component.html',
})
export class HomesGridComponent implements OnInit {
  homes: Home[] = [];
  loading = false;
  errorMessage = '';
  pageNumber = 0;
  pageSize = 10;
  totalElements = 0;
  readonly Math = Math;

  constructor(
    private readonly homesApi: HomesApiService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(page = 0): void {
    this.loading = true;
    this.errorMessage = '';

    this.homesApi.getPage(page, this.pageSize).subscribe({
      next: (response) => {
        this.homes = response.content;
        this.pageNumber = response.pageNumber;
        this.pageSize = response.pageSize;
        this.totalElements = response.totalElements;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible obtener las viviendas.';
        this.homes = [];
        this.loading = false;
      },
    });
  }

  onCreate(): void {
    this.router.navigate(['/homes/new']);
  }

  onEdit(home: Home): void {
    this.router.navigate([`/homes/${home.id}/edit`]);
  }

  onDelete(home: Home): void {
    const confirmed = window.confirm(`¿Deseas eliminar la vivienda "${home.number}"?`);
    if (!confirmed) {
      return;
    }

    this.loading = true;
    this.homesApi.delete(home.id).subscribe({
      next: () => {
        this.loadPage(this.pageNumber);
      },
      error: () => {
        this.errorMessage = 'No fue posible eliminar la vivienda';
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