import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { finalize, Subject, takeUntil } from 'rxjs';
import {
  BreadcrumbItem,
  PageBreadcrumbComponent,
} from '../../../shared/components/common/page-breadcrumb/page-breadcrumb.component';
import { InputFieldComponent } from '@shared/components/form/input/input-field.component';
import { ButtonComponent } from '@shared/components/ui/button/button.component';
import { LabelComponent } from '@shared/components/form/label/label.component';
import { PersonSelectorComponent } from '@shared/components/form/person-selector/person-selector.component';
import { HomesApiService } from '@core/homes/homes-api.service';
import { ResidencesApiService } from '@core/residences/residences-api.service';
import { TypeHomesApiService } from '@core/type-homes/type-homes-api.service';
import { Home } from '@core/homes/home.models';
import { Residence } from '@core/residences/residence.models';
import { TypeHome } from '@core/type-homes/type-home.models';
import { Person } from '@core/persons/person.models';

@Component({
  selector: 'app-homes-form',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    PageBreadcrumbComponent,
    InputFieldComponent,
    ButtonComponent,
    LabelComponent,
    PersonSelectorComponent,
  ],
  templateUrl: './homes-form.component.html',
})
export class HomesFormComponent implements OnInit, OnDestroy {
  form: FormGroup;
  loading = false;
  saving = false;
  errorMessage = '';
  readonly homeCrumbs: BreadcrumbItem[] = [{ label: 'Viviendas', link: '/homes' }];
  
  // Datos para selects
  residences: Residence[] = [];
  typeHomes: TypeHome[] = [];
  selectedPersons: Person[] = [];
  
  private homeId: number | null = null;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly homesApi: HomesApiService,
    private readonly residencesApi: ResidencesApiService,
    private readonly typeHomesApi: TypeHomesApiService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      number: ['', [Validators.required, Validators.maxLength(10)]],
      model: ['', [Validators.required, Validators.maxLength(50)]],
      state: ['ACTIVE'],
      residenceId: ['', [Validators.required]],
      typeHomeId: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.loadSelectData();
    
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const idParam = params.get('id');
      if (idParam) {
        this.homeId = Number(idParam);
        this.loadHome(this.homeId);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get isEdit(): boolean {
    return this.homeId !== null;
  }

  onSubmit(): void {
    if (this.saving || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.mapFormToPayload();
    this.saving = true;
    this.errorMessage = '';

    const request$ = this.isEdit && this.homeId !== null
      ? this.homesApi.update(this.homeId, { ...payload, id: this.homeId })
      : this.homesApi.create(payload);

    request$
      .pipe(finalize(() => (this.saving = false)))
      .subscribe({
        next: () => {
          this.router.navigate(['/homes']);
        },
        error: () => {
          this.errorMessage = 'No fue posible guardar la vivienda.';
        },
      });
  }

  onCancel(): void {
    this.router.navigate(['/homes']);
  }

  onPersonsChange(persons: Person[]): void {
    this.selectedPersons = persons;
  }

  private loadSelectData(): void {
    // Cargar residencias
    this.residencesApi.getAll().subscribe({
      next: (residences) => {
        this.residences = residences;
      },
      error: () => {
        this.errorMessage = 'Error al cargar las residencias.';
      }
    });

    // Cargar tipos de vivienda
    this.typeHomesApi.getAll().subscribe({
      next: (typeHomes) => {
        this.typeHomes = typeHomes;
      },
      error: () => {
        this.errorMessage = 'Error al cargar los tipos de vivienda.';
      }
    });

    // No necesitamos cargar personas aquí, el PersonSelectorComponent lo maneja
  }

  private loadHome(id: number): void {
    this.loading = true;
    this.homesApi
      .getById(id)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (home) => this.populateForm(home),
        error: () => {
          this.errorMessage = 'No fue posible cargar la vivienda seleccionada.';
        },
      });
  }

  private populateForm(home: Home): void {
    this.form.patchValue({
      number: home.number,
      model: home.model,
      state: home.state,
      residenceId: home.residence?.id,
      typeHomeId: home.typeHome?.id,
    });
    
    this.selectedPersons = [...(home.persons || [])];
  }

  private mapFormToPayload() {
    const { number, model, state, residenceId, typeHomeId } = this.form.value;
    
    const selectedResidence = this.residences.find(r => r.id === Number(residenceId));
    const selectedTypeHome = this.typeHomes.find(t => t.id === Number(typeHomeId));
    
    return {
      number,
      model,
      state,
      residence: selectedResidence!,
      typeHome: selectedTypeHome!,
      persons: this.selectedPersons,
    };
  }
}