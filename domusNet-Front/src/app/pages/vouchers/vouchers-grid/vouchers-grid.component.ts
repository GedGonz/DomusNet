import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { VouchersApiService } from '@core/vouchers/vouchers-api.service';
import { Voucher } from '@core/vouchers/voucher.models';

@Component({
  selector: 'app-vouchers-grid',
  standalone: true,
  imports: [CommonModule, RouterModule, PageBreadcrumbComponent, ButtonComponent],
  templateUrl: './vouchers-grid.component.html',
})
export class VouchersGridComponent implements OnInit {
  vouchers: Voucher[] = [];
  loading = false;
  errorMessage = '';
  pageNumber = 0;
  pageSize = 10;
  totalElements = 0;
  readonly Math = Math;

  constructor(
    private readonly vouchersApi: VouchersApiService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(page = 0): void {
    this.loading = true;
    this.errorMessage = '';

    this.vouchersApi.getPage(page, this.pageSize).subscribe({
      next: (response) => {
        this.vouchers = response.content;
        this.pageNumber = response.pageNumber;
        this.pageSize = response.pageSize;
        this.totalElements = response.totalElements;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible obtener los comprobantes.';
        this.vouchers = [];
        this.loading = false;
      },
    });
  }

  onCreate(): void {
    this.router.navigate(['/vouchers/new']);
  }

  onEdit(voucher: Voucher): void {
    this.router.navigate([`/vouchers/${voucher.id}/edit`]);
  }

  onDelete(voucher: Voucher): void {
    const confirmed = window.confirm(`¿Deseas eliminar el comprobante "${voucher.numReference}"?`);
    if (!confirmed) {
      return;
    }

    this.loading = true;
    this.vouchersApi.delete(voucher.id).subscribe({
      next: () => {
        this.loadPage(this.pageNumber);
      },
      error: () => {
        this.errorMessage = 'No fue posible eliminar el comprobante';
        this.loading = false;
      },
    });
  }

  onRevert(voucher: Voucher): void {
    const confirmed = window.confirm(`¿Deseas revertir las cuentas por cobrar del comprobante "${voucher.numReference}"?`);
    if (!confirmed) {
      return;
    }

    this.loading = true;
    this.vouchersApi.revert(voucher.id).subscribe({
      next: (result) => {
        if (result.includes('Error')) {
          this.errorMessage = result;
        } else {
          this.loadPage(this.pageNumber);
        }
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible revertir el comprobante';
        this.loading = false;
      },
    });
  }

  getStateLabel(state: string): string {
    switch (state) {
      case 'PENDING': return 'Pendiente';
      case 'APPROVED': return 'Aprobado';
      case 'REJECTED': return 'Rechazado';
      default: return state;
    }
  }

  getTypeLabel(type: string): string {
    switch (type) {
      case 'TRANSFER': return 'Transferencia';
      case 'BANK_DEPOSIT': return 'Depósito bancario';
      default: return type;
    }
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