import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { AccountsReceivableApiService } from '@core/accounts-receivable/accounts-receivable-api.service';
import { AccountsReceivable, AccountsReceivableFilters } from '@core/accounts-receivable/accounts-receivable.models';
import { HomesApiService } from '@core/homes/homes-api.service';
import { ParametersApiService } from '@core/parameters/parameters-api.service';
import { Home } from '@core/homes/home.models';
import { Parameter } from '@core/parameters/parameter.models';

@Component({
  selector: 'app-accounts-receivable-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, PageBreadcrumbComponent, ButtonComponent],
  templateUrl: './accounts-receivable-grid.component.html',
})
export class AccountsReceivableGridComponent implements OnInit {
  accountsReceivable: AccountsReceivable[] = [];
  homes: Home[] = [];
  parameters: Parameter[] = [];
  loading = false;
  errorMessage = '';
  pageNumber = 0;
  pageSize = 10;
  totalElements = 0;
  readonly Math = Math;

  // Filtros
  filters: AccountsReceivableFilters = {};
  showFilters = false;

  constructor(
    private readonly accountsReceivableApi: AccountsReceivableApiService,
    private readonly homesApi: HomesApiService,
    private readonly parametersApi: ParametersApiService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadFilterOptions();
    this.loadPage();
  }

  loadFilterOptions(): void {
    // Cargar homes para filtro
    this.homesApi.getPage(0, 100).subscribe({
      next: (response) => {
        this.homes = response.content;
      },
      error: (error) => {
        console.error('Error loading homes:', error);
      }
    });

    // Cargar parameters para filtro
    this.parametersApi.getPage(0, 100).subscribe({
      next: (response) => {
        this.parameters = response.content;
      },
      error: (error) => {
        console.error('Error loading parameters:', error);
      }
    });
  }

  loadPage(): void {
    this.loading = true;
    this.errorMessage = '';

    this.accountsReceivableApi.getPage(this.pageNumber, this.pageSize, this.filters).subscribe({
      next: (response) => {
        this.accountsReceivable = response.content;
        this.totalElements = response.totalElements;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading accounts receivable:', error);
        this.errorMessage = 'Error al cargar las cuentas por cobrar. Por favor, intente nuevamente.';
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.pageNumber = 0; // Reset to first page when applying filters
    this.loadPage();
  }

  clearFilters(): void {
    this.filters = {};
    this.pageNumber = 0;
    this.loadPage();
  }

  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }

  onPageChange(page: number): void {
    this.pageNumber = page;
    this.loadPage();
  }

  editAccountsReceivable(id: number): void {
    this.router.navigate(['/accounts-receivable', id, 'edit']);
  }

  deleteAccountsReceivable(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar esta cuenta por cobrar?')) {
      this.accountsReceivableApi.delete(id).subscribe({
        next: () => {
          this.loadPage();
        },
        error: (error) => {
          console.error('Error deleting accounts receivable:', error);
          this.errorMessage = 'Error al eliminar la cuenta por cobrar.';
        }
      });
    }
  }

  generateMonthlyDebt(): void {
    const today = new Date().toISOString().split('T')[0];
    
    if (confirm('¿Desea generar las deudas mensuales para la fecha actual?')) {
      this.loading = true;
      this.accountsReceivableApi.generateMonthlyDebt(today).subscribe({
        next: () => {
          this.loadPage();
          alert('Deudas mensuales generadas exitosamente');
        },
        error: (error) => {
          console.error('Error generating monthly debt:', error);
          this.errorMessage = 'Error al generar las deudas mensuales.';
          this.loading = false;
        }
      });
    }
  }

  // Métodos de utilidad para la vista
  calculateBalance(account: AccountsReceivable): number {
    return this.accountsReceivableApi.calculateBalance(account);
  }

  getPaymentStatus(account: AccountsReceivable): string {
    return this.accountsReceivableApi.getPaymentStatus(account);
  }

  getStatusColor(account: AccountsReceivable): string {
    const status = this.getPaymentStatus(account);
    return this.accountsReceivableApi.getStatusColor(status);
  }

  getStatusText(account: AccountsReceivable): string {
    const status = this.getPaymentStatus(account);
    switch (status) {
      case 'paid': return 'Pagado';
      case 'partial': return 'Parcial';
      case 'pending': return 'Pendiente';
      case 'overdue': return 'Vencido';
      default: return 'Desconocido';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(amount);
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('es-CO');
  }

  get totalPages(): number {
    return Math.ceil(this.totalElements / this.pageSize);
  }

  get startItem(): number {
    return this.pageNumber * this.pageSize + 1;
  }

  get endItem(): number {
    return Math.min((this.pageNumber + 1) * this.pageSize, this.totalElements);
  }
}