import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { finalize, Subject, takeUntil } from 'rxjs';
import {
  BreadcrumbItem,
  PageBreadcrumbComponent,
} from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { InputFieldComponent } from '@shared/components/form/input/input-field.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { LabelComponent } from '@shared/components/form/label/label.component';
import { ParametersApiService } from '@core/parameters/parameters-api.service';
import { Parameter } from '@core/parameters/parameter.models';

@Component({
  selector: 'app-parameters-new',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    PageBreadcrumbComponent,
    InputFieldComponent,
    ButtonComponent,
    LabelComponent,
  ],
  templateUrl: './parameters-new.component.html',
})
export class ParametersFormComponent implements OnInit, OnDestroy {
  form: FormGroup;
  loading = false;
  saving = false;
  errorMessage = '';
  readonly parameterCrumbs: BreadcrumbItem[] = [{ label: 'Parámetros', link: '/parameters' }];
  private parameterId: number | null = null;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly parametersApi: ParametersApiService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      concept: ['', [Validators.required, Validators.maxLength(100)]],
      amount: [null, [Validators.required, Validators.min(0)]],
      dateRecord: [this.todayAsString(), [Validators.required]],
      state: ['ACTIVE'],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.parameterId = Number(idParam);
        this.loadParameter(this.parameterId);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get isEdit(): boolean {
    return this.parameterId !== null;
  }

  onSubmit(): void {
    if (this.saving || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.mapFormToPayload();
    this.saving = true;
    this.errorMessage = '';

    const request$ = this.isEdit && this.parameterId !== null
      ? this.parametersApi.update(this.parameterId, { ...payload, id: this.parameterId })
      : this.parametersApi.create(payload);

    request$
      .pipe(finalize(() => (this.saving = false)))
      .subscribe({
        next: () => {
          this.router.navigate(['/parameters']);
        },
        error: () => {
          this.errorMessage = 'No fue posible guardar el parámetro.';
        },
      });
  }

  onCancel(): void {
    this.router.navigate(['/parameters']);
  }

  private loadParameter(id: number): void {
    this.loading = true;
    this.parametersApi
      .getById(id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (parameter) => this.populateForm(parameter),
        error: () => {
          this.errorMessage = 'No fue posible cargar el parámetro seleccionado.';
        },
      });
  }

  private populateForm(parameter: Parameter): void {
    this.form.patchValue({
      concept: parameter.concept,
      amount: parameter.amount,
      dateRecord: this.toDateInputValue(parameter.dateRecord),
      state: parameter.state,
    });
  }

  private mapFormToPayload() {
    const { concept, amount, dateRecord, state } = this.form.value;
    return {
      concept,
      amount: Number(amount),
      dateRecord: this.toDateInputValue(dateRecord),
      state,
    };
  }

  private todayAsString(): string {
    return this.toDateInputValue(new Date().toISOString());
  }

  private toDateInputValue(value: string | Date): string {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) {
      return new Date().toISOString().slice(0, 10);
    }
    return date.toISOString().slice(0, 10);
  }
}
