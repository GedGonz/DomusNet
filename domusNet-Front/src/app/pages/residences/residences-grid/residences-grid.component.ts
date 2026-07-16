import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { ResidencesApiService } from '@core/residences/residences-api.service';
import { Residence } from '@core/residences/residence.models';

@Component({
  selector: 'app-residences-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBreadcrumbComponent, ButtonComponent],
  templateUrl: './residences-grid.component.html',
})
export class ResidencesGridComponent implements OnInit {
  residences: Residence[] = [];
  loading = false;
  errorMessage = '';
  pageNumber = 0;
  pageSize = 10;
  totalElements = 0;
  readonly Math = Math;

  constructor(
    private readonly residencesApi: ResidencesApiService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(page = 0): void {
    this.loading = true;
    this.errorMessage = '';

    this.residencesApi.getPage(page, this.pageSize).subscribe({
      next: (response) => {
        this.residences = response.content;
        this.pageNumber = response.pageNumber;
        this.pageSize = response.pageSize;
        this.totalElements = response.totalElements;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible obtener las residencias.';
        this.residences = [];
        this.loading = false;
      },
    });
  }

  onCreate(): void {
    this.router.navigate(['/residences/new']);
  }

  onEdit(residence: Residence): void {
    this.router.navigate([`/residences/${residence.id}/edit`]);
  }

  onDelete(residence: Residence): void {
    const confirmed = window.confirm(`¿Deseas eliminar la residencia "${residence.name}"?`);
    if (!confirmed) {
      return;
    }

    this.loading = true;
    this.residencesApi.delete(residence.id).subscribe({
      next: () => {
        this.loadPage(this.pageNumber);
      },
      error: () => {
        this.errorMessage = 'No fue posible eliminar la residencia';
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