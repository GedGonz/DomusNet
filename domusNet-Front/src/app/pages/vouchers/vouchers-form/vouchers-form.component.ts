import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, combineLatest, takeUntil } from 'rxjs';

import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { VouchersApiService } from '@core/vouchers/vouchers-api.service';
import { HomesApiService } from '@core/homes/homes-api.service';
import { Voucher, VoucherRequest } from '@core/vouchers/voucher.models';
import { Home } from '@core/homes/home.models';

@Component({
  selector: 'app-vouchers-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, PageBreadcrumbComponent, ButtonComponent],
  templateUrl: './vouchers-form.component.html',
})
export class VouchersFormComponent implements OnInit, OnDestroy {
  form!: FormGroup;
  loading = false;
  saving = false;
  errorMessage = '';
  isEdit = false;
  voucherId?: number;
  
  homes: Home[] = [];
  selectedFile: File | null = null;
  currentVoucher?: Voucher;

  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly vouchersApi: VouchersApiService,
    private readonly homesApi: HomesApiService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.loadSelectData();

    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.voucherId = Number(id);
        this.isEdit = true;
        this.loadVoucher();
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private buildForm(): void {
    this.form = this.fb.group({
      concept: ['', [Validators.required, Validators.maxLength(100)]],
      amount: ['', [Validators.required, Validators.min(0.01)]],
      numReference: ['', [Validators.required, Validators.maxLength(50)]],
      dateRecord: ['', Validators.required],
      periodInit: ['', Validators.required],
      periodEnd: ['', Validators.required],
      typeVoucher: ['', Validators.required],
      homeId: ['', Validators.required],
    });
  }

  private loadSelectData(): void {
    this.loading = true;
    
    this.homesApi.getAll().subscribe({
      next: (homes) => {
        this.homes = homes;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible cargar las viviendas disponibles';
        this.loading = false;
      },
    });
  }

  private loadVoucher(): void {
    if (!this.voucherId) return;

    this.loading = true;
    this.vouchersApi.getById(this.voucherId).subscribe({
      next: (voucher) => {
        this.currentVoucher = voucher;
        this.populateForm(voucher);
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible cargar el comprobante';
        this.loading = false;
      },
    });
  }

  private populateForm(voucher: Voucher): void {
    this.form.patchValue({
      concept: voucher.concept,
      amount: voucher.amount,
      numReference: voucher.numReference,
      dateRecord: voucher.dateRecord,
      periodInit: voucher.periodInit,
      periodEnd: voucher.periodEnd,
      typeVoucher: voucher.typeVoucher,
      homeId: voucher.home?.id,
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      
      // Validar tipo de archivo
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
      if (!allowedTypes.includes(this.selectedFile.type)) {
        this.errorMessage = 'Solo se permiten archivos de imagen (JPEG, PNG, GIF) o PDF';
        this.selectedFile = null;
        input.value = '';
        return;
      }
      
      // Validar tamaño (5MB máximo)
      if (this.selectedFile.size > 5 * 1024 * 1024) {
        this.errorMessage = 'El archivo no debe superar los 5MB';
        this.selectedFile = null;
        input.value = '';
        return;
      }
      
      this.errorMessage = '';
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.value;
    const selectedHome = this.homes.find(h => h.id === Number(formValue.homeId));
    
    if (!selectedHome) {
      this.errorMessage = 'Debe seleccionar una vivienda válida';
      return;
    }

    const payload: VoucherRequest = {
      concept: formValue.concept,
      amount: Number(formValue.amount),
      numReference: formValue.numReference,
      dateRecord: formValue.dateRecord,
      periodInit: formValue.periodInit,
      periodEnd: formValue.periodEnd,
      typeVoucher: formValue.typeVoucher,
      home: selectedHome,
      resourceFile: this.selectedFile || undefined,
    };

    this.saving = true;
    this.errorMessage = '';

    const request$ = this.isEdit && this.voucherId
      ? this.vouchersApi.update(this.voucherId, { ...payload, id: this.voucherId })
      : this.vouchersApi.create(payload);

    request$.subscribe({
      next: () => {
        this.router.navigate(['/vouchers']);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Ocurrió un error al guardar el comprobante';
        this.saving = false;
      },
    });
  }

  onCancel(): void {
    this.router.navigate(['/vouchers']);
  }

  getFieldError(fieldName: string): string | null {
    const field = this.form.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `Este campo es requerido`;
      if (field.errors['maxlength']) return `Máximo ${field.errors['maxlength'].requiredLength} caracteres`;
      if (field.errors['min']) return `El valor mínimo es ${field.errors['min'].min}`;
    }
    return null;
  }

  getTypeVoucherOptions() {
    return [
      { value: 'TRANSFER', label: 'Transferencia' },
      { value: 'BANK_DEPOSIT', label: 'Depósito bancario' }
    ];
  }
}