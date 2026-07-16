import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { PersonsApiService } from '@core/persons/persons-api.service';
import { Person } from '@core/persons/person.models';

@Component({
  selector: 'app-persons-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBreadcrumbComponent, ButtonComponent],
  templateUrl: './persons-grid.component.html',
})
export class PersonsGridComponent implements OnInit {
  persons: Person[] = [];
  loading = false;
  errorMessage = '';
  pageNumber = 0;
  pageSize = 10;
  totalElements = 0;
  readonly Math = Math;

  constructor(
    private readonly personsApi: PersonsApiService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(page = 0): void {
    this.loading = true;
    this.errorMessage = '';

    this.personsApi.getPage(page, this.pageSize).subscribe({
      next: (response) => {
        this.persons = response.content;
        this.pageNumber = response.pageNumber;
        this.pageSize = response.pageSize;
        this.totalElements = response.totalElements;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible obtener las personas.';
        this.persons = [];
        this.loading = false;
      },
    });
  }

  onCreate(): void {
    this.router.navigate(['/persons/new']);
  }

  onEdit(person: Person): void {
    this.router.navigate([`/persons/${person.id}/edit`]);
  }

  onDelete(person: Person): void {
    const confirmed = window.confirm(`¿Deseas eliminar a "${person.name} ${person.lastname}"?`);
    if (!confirmed) {
      return;
    }

    this.loading = true;
    this.personsApi.delete(person.id).subscribe({
      next: () => {
        this.loadPage(this.pageNumber);
      },
      error: () => {
        this.errorMessage = 'No fue posible eliminar la persona';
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