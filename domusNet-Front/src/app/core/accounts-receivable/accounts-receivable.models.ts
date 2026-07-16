import { Home } from '../homes/home.models';
import { Parameter } from '../parameters/parameter.models';

export interface AccountsReceivable {
  id: number;
  concept: string;
  totalAmount: number;
  paidAmount: number;
  dueDate: string; // ISO date string
  home: Home;
  parameter: Parameter;
  state?: AccountsReceivableState;
}

export interface AccountsReceivableState {
  id: number;
  name: 'PAGADO' | 'PARCIALMENTE PAGADO' | 'PENDIENTE' | 'VENCIDO';
  description: string;
}

export interface AccountsReceivableRequest {
  concept: string;
  totalAmount: number;
  paidAmount: number;
  dueDate: string; // ISO date string
  home: Home;
  parameter: Parameter;
}

export interface AccountsReceivableResponse {
  id: number;
  concept: string;
  totalAmount: number;
  paidAmount: number;
  dueDate: string; // ISO date string
  home: Home;
  parameter: Parameter;
  state?: AccountsReceivableState;
}

export interface AccountsReceivableFilters {
  homeId?: number;
  parameterId?: number;
  state?: string;
  dueDateFrom?: string;
  dueDateTo?: string;
  onlyPending?: boolean;
}