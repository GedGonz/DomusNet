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
import { ResidencesApiService } from '@core/residences/residences-api.service';
import { Residence } from '@core/residences/residence.models';

@Component({
  selector: 'app-residences-form',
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
  templateUrl: './residences-form.component.html',
})
export class ResidencesFormComponent implements OnInit, OnDestroy {
  form: FormGroup;
  loading = false;
  saving = false;
  errorMessage = '';
  readonly residenceCrumbs: BreadcrumbItem[] = [{ label: 'Residencias', link: '/residences' }];
  private residenceId: number | null = null;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly residencesApi: ResidencesApiService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      location: ['', [Validators.required, Validators.maxLength(100)]],
      telephone: ['', [Validators.required, Validators.min(1000000), Validators.max(999999999)]],
      fundingDate: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.residenceId = Number(idParam);
        this.loadResidence(this.residenceId);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get isEdit(): boolean {
    return this.residenceId !== null;
  }

  onSubmit(): void {
    if (this.saving || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.mapFormToPayload();
    this.saving = true;
    this.errorMessage = '';

    const request$ = this.isEdit && this.residenceId !== null
      ? this.residencesApi.update(this.residenceId, { ...payload, id: this.residenceId })
      : this.residencesApi.create(payload);

    request$
      .pipe(finalize(() => (this.saving = false)))
      .subscribe({
        next: () => {
          this.router.navigate(['/residences']);
        },
        error: () => {
          this.errorMessage = 'No fue posible guardar la residencia.';
        },
      });
  }

  onCancel(): void {
    this.router.navigate(['/residences']);
  }

  private loadResidence(id: number): void {
    this.loading = true;
    this.residencesApi
      .getById(id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (residence) => this.populateForm(residence),
        error: () => {
          this.errorMessage = 'No fue posible cargar la residencia seleccionada.';
        },
      });
  }

  private populateForm(residence: Residence): void {
    this.form.patchValue({
      name: residence.name,
      location: residence.location,
      telephone: residence.telephone,
      fundingDate: residence.fundingDate,
    });
  }

  private mapFormToPayload() {
    const { name, location, telephone, fundingDate } = this.form.value;
    return {
      name,
      location,
      telephone: Number(telephone),
      fundingDate,
    };
  }
}