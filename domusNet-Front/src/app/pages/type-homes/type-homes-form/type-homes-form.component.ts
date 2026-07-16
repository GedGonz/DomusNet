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
import { TypeHomesApiService } from '@core/type-homes/type-homes-api.service';
import { TypeHome } from '@core/type-homes/type-home.models';

@Component({
  selector: 'app-type-homes-form',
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
  templateUrl: './type-homes-form.component.html',
})
export class TypeHomesFormComponent implements OnInit, OnDestroy {
  form: FormGroup;
  loading = false;
  saving = false;
  errorMessage = '';
  readonly typeHomeCrumbs: BreadcrumbItem[] = [{ label: 'Tipos de vivienda', link: '/type-homes' }];
  private typeHomeId: number | null = null;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly typeHomesApi: TypeHomesApiService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      description: ['', [Validators.required, Validators.maxLength(50)]],
      discount: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
      state: ['ACTIVE'],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.typeHomeId = Number(idParam);
        this.loadTypeHome(this.typeHomeId);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get isEdit(): boolean {
    return this.typeHomeId !== null;
  }

  onSubmit(): void {
    if (this.saving || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.mapFormToPayload();
    this.saving = true;
    this.errorMessage = '';

    const request$ = this.isEdit && this.typeHomeId !== null
      ? this.typeHomesApi.update(this.typeHomeId, { ...payload, id: this.typeHomeId })
      : this.typeHomesApi.create(payload);

    request$
      .pipe(finalize(() => (this.saving = false)))
      .subscribe({
        next: () => {
          this.router.navigate(['/type-homes']);
        },
        error: () => {
          this.errorMessage = 'No fue posible guardar el tipo de vivienda.';
        },
      });
  }

  onCancel(): void {
    this.router.navigate(['/type-homes']);
  }

  private loadTypeHome(id: number): void {
    this.loading = true;
    this.typeHomesApi
      .getById(id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (typeHome) => this.populateForm(typeHome),
        error: () => {
          this.errorMessage = 'No fue posible cargar el tipo de vivienda seleccionado.';
        },
      });
  }

  private populateForm(typeHome: TypeHome): void {
    this.form.patchValue({
      name: typeHome.name,
      description: typeHome.description,
      discount: typeHome.discount,
      state: typeHome.state,
    });
  }

  private mapFormToPayload() {
    const { name, description, discount, state } = this.form.value;
    return {
      name,
      description,
      discount: Number(discount),
      state,
    };
  }
}