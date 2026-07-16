import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, forwardRef } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { Subject, debounceTime, distinctUntilChanged, takeUntil, switchMap, of } from 'rxjs';
import { PersonsApiService } from '@core/persons/persons-api.service';
import { Person } from '@core/persons/person.models';

@Component({
  selector: 'app-person-selector',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PersonSelectorComponent),
      multi: true,
    },
  ],
  templateUrl: './person-selector.component.html',
})
export class PersonSelectorComponent implements OnInit, OnDestroy, ControlValueAccessor {
  @Input() placeholder = 'Buscar personas...';
  @Input() disabled = false;
  @Input() 
  set initialPersons(persons: Person[]) {
    if (persons && persons.length > 0) {
      this.selectedPersons = [...persons];
      this.emitChange();
    }
  }
  @Output() selectionChange = new EventEmitter<Person[]>();

  searchControl = new FormControl('');
  selectedPersons: Person[] = [];
  allPersons: Person[] = [];
  filteredPersons: Person[] = [];
  isDropdownOpen = false;
  isLoading = false;
  
  private readonly destroy$ = new Subject<void>();
  private onChange = (value: Person[]) => {};
  private onTouched = () => {};

  constructor(private readonly personsApi: PersonsApiService) {}

  ngOnInit(): void {
    // Cargar todas las personas al inicializar
    this.loadAllPersons();
    
    // Configurar búsqueda con debounce
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe((searchTerm) => {
        this.filterPersons(searchTerm || '');
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // ControlValueAccessor implementation
  writeValue(value: Person[]): void {
    this.selectedPersons = value || [];
  }

  registerOnChange(fn: (value: Person[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    if (isDisabled) {
      this.searchControl.disable();
    } else {
      this.searchControl.enable();
    }
  }

  onSearchFocus(): void {
    this.onTouched();
    this.isDropdownOpen = true;
  }

  onSearchBlur(): void {
    // Delay para permitir clicks en el dropdown
    setTimeout(() => {
      this.isDropdownOpen = false;
    }, 200);
  }

  selectPerson(person: Person): void {
    if (this.isPersonSelected(person)) {
      return;
    }

    this.selectedPersons = [...this.selectedPersons, person];
    this.searchControl.setValue('');
    this.isDropdownOpen = false;
    this.emitChange();
  }

  removePerson(person: Person): void {
    this.selectedPersons = this.selectedPersons.filter(p => p.id !== person.id);
    this.emitChange();
  }

  isPersonSelected(person: Person): boolean {
    return this.selectedPersons.some(p => p.id === person.id);
  }

  private loadAllPersons(): void {
    this.isLoading = true;
    this.personsApi.getAll().subscribe({
      next: (persons) => {
        this.allPersons = persons;
        this.filteredPersons = persons;
        this.isLoading = false;
      },
      error: () => {
        this.allPersons = [];
        this.filteredPersons = [];
        this.isLoading = false;
      }
    });
  }

  private filterPersons(searchTerm: string): void {
    if (!searchTerm) {
      this.filteredPersons = this.allPersons;
      return;
    }

    const search = searchTerm.toLowerCase();
    this.filteredPersons = this.allPersons.filter(person => {
      const fullName = `${person.name} ${person.lastname}`.toLowerCase();
      const email = person.email1.toLowerCase();
      return fullName.includes(search) || email.includes(search);
    });
  }

  private emitChange(): void {
    this.onChange(this.selectedPersons);
    this.selectionChange.emit(this.selectedPersons);
  }
}