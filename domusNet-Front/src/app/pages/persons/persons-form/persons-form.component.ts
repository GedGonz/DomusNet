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
import { PersonsApiService } from '@core/persons/persons-api.service';
import { Person } from '@core/persons/person.models';

@Component({
  selector: 'app-persons-form',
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
  templateUrl: './persons-form.component.html',
})
export class PersonsFormComponent implements OnInit, OnDestroy {
  form: FormGroup;
  loading = false;
  saving = false;
  errorMessage = '';
  readonly personCrumbs: BreadcrumbItem[] = [{ label: 'Personas', link: '/persons' }];
  private personId: number | null = null;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly personsApi: PersonsApiService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(50)]],
      lastname: ['', [Validators.required, Validators.maxLength(50)]],
      phone1: ['', [Validators.required, Validators.min(1000000), Validators.max(999999999)]],
      email1: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
      phone2: ['', [Validators.required, Validators.min(1000000), Validators.max(999999999)]],
      email2: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.personId = Number(idParam);
        this.loadPerson(this.personId);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get isEdit(): boolean {
    return this.personId !== null;
  }

  onSubmit(): void {
    if (this.saving || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.mapFormToPayload();
    this.saving = true;
    this.errorMessage = '';

    const request$ = this.isEdit && this.personId !== null
      ? this.personsApi.update(this.personId, { ...payload, id: this.personId })
      : this.personsApi.create(payload);

    request$
      .pipe(finalize(() => (this.saving = false)))
      .subscribe({
        next: () => {
          this.router.navigate(['/persons']);
        },
        error: () => {
          this.errorMessage = 'No fue posible guardar la persona.';
        },
      });
  }

  onCancel(): void {
    this.router.navigate(['/persons']);
  }

  private loadPerson(id: number): void {
    this.loading = true;
    this.personsApi
      .getById(id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (person) => this.populateForm(person),
        error: () => {
          this.errorMessage = 'No fue posible cargar la persona seleccionada.';
        },
      });
  }

  private populateForm(person: Person): void {
    this.form.patchValue({
      name: person.name,
      lastname: person.lastname,
      phone1: person.phone1,
      email1: person.email1,
      phone2: person.phone2,
      email2: person.email2,
    });
  }

  private mapFormToPayload() {
    const { name, lastname, phone1, email1, phone2, email2 } = this.form.value;
    return {
      name,
      lastname,
      phone1: Number(phone1),
      email1,
      phone2: Number(phone2),
      email2,
    };
  }
}