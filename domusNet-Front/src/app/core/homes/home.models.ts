import { Residence } from '../residences/residence.models';
import { TypeHome } from '../type-homes/type-home.models';
import { Person } from '../persons/person.models';

export interface Home {
  id: number;
  number: string;
  model: string;
  state: 'ACTIVE' | 'INACTIVE';
  residence: Residence;
  typeHome: TypeHome;
  persons: Person[];
}

export interface HomeRequest {
  number: string;
  model: string;
  state: 'ACTIVE' | 'INACTIVE';
  residence: Residence;
  typeHome: TypeHome;
  persons: Person[];
}

export interface HomeResponse {
  id: number;
  number: string;
  model: string;
  state: 'ACTIVE' | 'INACTIVE';
  residence: Residence;
  typeHome: TypeHome;
  persons: Person[];
}