import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PageBreadcrumbComponent } from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { AccountsReceivableApiService } from '@core/accounts-receivable/accounts-receivable-api.service';
import { HomesApiService } from '@core/homes/homes-api.service';
import { ParametersApiService } from '@core/parameters/parameters-api.service';
import { AccountsReceivable, AccountsReceivableRequest } from '@core/accounts-receivable/accounts-receivable.models';
import { Home } from '@core/homes/home.models';
import { Parameter } from '@core/parameters/parameter.models';

@Component({
  selector: 'app-accounts-receivable-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageBreadcrumbComponent, ButtonComponent],
  templateUrl: './accounts-receivable-form.component.html',
})
export class AccountsReceivableFormComponent implements OnInit {
  form: FormGroup;
  homes: Home[] = [];
  parameters: Parameter[] = [];
  loading = false;
  saving = false;
  errorMessage = '';
  isEditMode = false;
  accountsReceivableId: number | null = null;

  constructor(
    private readonly fb: FormBuilder,
    private readonly accountsReceivableApi: AccountsReceivableApiService,
    private readonly homesApi: HomesApiService,
    private readonly parametersApi: ParametersApiService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    this.form = this.createForm();
  }

  ngOnInit(): void {
    this.loadFormData();
    this.checkEditMode();
  }

  createForm(): FormGroup {
    return this.fb.group({
      concept: ['', [Validators.required, Validators.maxLength(100)]],
      totalAmount: [0, [Validators.required, Validators.min(0)]],
      paidAmount: [0, [Validators.min(0)]],
      dueDate: ['', Validators.required],
      homeId: [null, Validators.required],
      parameterId: [null, Validators.required]
    });
  }

  loadFormData(): void {
    this.loading = true;

    // Cargar homes
    this.homesApi.getPage(0, 100).subscribe({
      next: (response) => {
        this.homes = response.content;
      },
      error: (error) => {
        console.error('Error loading homes:', error);
        this.errorMessage = 'Error al cargar las viviendas.';
      }
    });

    // Cargar parameters
    this.parametersApi.getPage(0, 100).subscribe({
      next: (response) => {
        this.parameters = response.content;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading parameters:', error);
        this.errorMessage = 'Error al cargar los parámetros.';
        this.loading = false;
      }
    });
  }

  checkEditMode(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.accountsReceivableId = parseInt(id, 10);
      this.loadAccountsReceivable();
    }
  }

  loadAccountsReceivable(): void {
    if (!this.accountsReceivableId) return;

    this.loading = true;
    this.accountsReceivableApi.getById(this.accountsReceivableId).subscribe({
      next: (accountsReceivable) => {
        this.populateForm(accountsReceivable);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading accounts receivable:', error);
        this.errorMessage = 'Error al cargar la cuenta por cobrar.';
        this.loading = false;
      }
    });
  }

  populateForm(accountsReceivable: AccountsReceivable): void {
    this.form.patchValue({
      concept: accountsReceivable.concept,
      totalAmount: accountsReceivable.totalAmount,
      paidAmount: accountsReceivable.paidAmount || 0,
      dueDate: accountsReceivable.dueDate,
      homeId: accountsReceivable.home.id,
      parameterId: accountsReceivable.parameter.id
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    const formValue = this.form.value;
    const selectedHome = this.homes.find(h => h.id === formValue.homeId);
    const selectedParameter = this.parameters.find(p => p.id === formValue.parameterId);

    if (!selectedHome || !selectedParameter) {
      this.errorMessage = 'Vivienda o parámetro no válido.';
      this.saving = false;
      return;
    }

    const accountsReceivableRequest: AccountsReceivableRequest = {
      concept: formValue.concept,
      totalAmount: formValue.totalAmount,
      paidAmount: formValue.paidAmount,
      dueDate: formValue.dueDate,
      home: selectedHome,
      parameter: selectedParameter
    };

    const operation = this.isEditMode && this.accountsReceivableId
      ? this.accountsReceivableApi.update(this.accountsReceivableId, accountsReceivableRequest)
      : this.accountsReceivableApi.create(accountsReceivableRequest);

    operation.subscribe({
      next: () => {
        this.router.navigate(['/accounts-receivable']);
      },
      error: (error) => {
        console.error('Error saving accounts receivable:', error);
        this.errorMessage = 'Error al guardar la cuenta por cobrar. Por favor, intente nuevamente.';
        this.saving = false;
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/accounts-receivable']);
  }

  markFormGroupTouched(): void {
    Object.keys(this.form.controls).forEach(key => {
      const control = this.form.get(key);
      control?.markAsTouched();
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field && field.errors && (field.dirty || field.touched)) {
      if (field.errors['required']) {
        return 'Este campo es requerido.';
      }
      if (field.errors['min']) {
        return `El valor mínimo es ${field.errors['min'].min}.`;
      }
      if (field.errors['maxlength']) {
        return `Máximo ${field.errors['maxlength'].requiredLength} caracteres.`;
      }
    }
    return '';
  }

  // Métodos de utilidad para la vista
  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP'
    }).format(amount);
  }

  calculateBalance(): number {
    const totalAmount = this.form.get('totalAmount')?.value || 0;
    const paidAmount = this.form.get('paidAmount')?.value || 0;
    return totalAmount - paidAmount;
  }

  onParameterChange(): void {
    const parameterId = this.form.get('parameterId')?.value;
    const selectedParameter = this.parameters.find(p => p.id === parameterId);
    
    if (selectedParameter && !this.isEditMode) {
      // Auto-llenar concepto y monto si es una nueva cuenta
      this.form.patchValue({
        concept: selectedParameter.concept,
        totalAmount: selectedParameter.amount
      });
    }
  }

  get pageTitle(): string {
    return this.isEditMode ? 'Editar cuenta por cobrar' : 'Nueva cuenta por cobrar';
  }

  get submitButtonText(): string {
    return this.isEditMode ? 'Actualizar' : 'Crear';
  }
}