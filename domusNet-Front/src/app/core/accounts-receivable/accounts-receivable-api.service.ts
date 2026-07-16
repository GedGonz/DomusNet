import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
  timestamp: string;
}

interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
import { 
  AccountsReceivable, 
  AccountsReceivableRequest, 
  AccountsReceivableFilters 
} from './accounts-receivable.models';

@Injectable({
  providedIn: 'root'
})
export class AccountsReceivableApiService {
  private readonly baseUrl = `${environment.apiUrl}/accountReceivable`;

  constructor(private readonly http: HttpClient) {}

  getPage(
    page: number = 0, 
    size: number = 10, 
    filters?: AccountsReceivableFilters
  ): Observable<PageResponse<AccountsReceivable>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    // Agregar filtros si existen
    if (filters) {
      if (filters.homeId) {
        params = params.set('homeId', filters.homeId.toString());
      }
      if (filters.parameterId) {
        params = params.set('parameterId', filters.parameterId.toString());
      }
      if (filters.state) {
        params = params.set('state', filters.state);
      }
      if (filters.dueDateFrom) {
        params = params.set('dueDateFrom', filters.dueDateFrom);
      }
      if (filters.dueDateTo) {
        params = params.set('dueDateTo', filters.dueDateTo);
      }
      if (filters.onlyPending) {
        params = params.set('onlyPending', filters.onlyPending.toString());
      }
    }

    return this.http
      .get<ApiResponse<PageResponse<AccountsReceivable>>>(this.baseUrl, { params })
      .pipe(map((response) => response.data));
  }

  getById(id: number): Observable<AccountsReceivable> {
    return this.http
      .get<ApiResponse<AccountsReceivable>>(`${this.baseUrl}/${id}`)
      .pipe(map((response) => response.data));
  }

  create(accountsReceivable: AccountsReceivableRequest): Observable<AccountsReceivable> {
    return this.http
      .post<ApiResponse<AccountsReceivable>>(`${this.baseUrl}`, accountsReceivable)
      .pipe(map((response) => response.data));
  }

  update(id: number, accountsReceivable: AccountsReceivableRequest): Observable<AccountsReceivable> {
    return this.http
      .put<ApiResponse<AccountsReceivable>>(`${this.baseUrl}/${id}`, accountsReceivable)
      .pipe(map((response) => response.data));
  }

  delete(id: number): Observable<boolean> {
    return this.http
      .delete<ApiResponse<string>>(`${this.baseUrl}/${id}`)
      .pipe(map((response) => response.data === 'true'));
  }

  generateMonthlyDebt(date: string): Observable<boolean> {
    return this.http
      .post<ApiResponse<string>>(`${this.baseUrl}/generate-monthly-debt`, { date })
      .pipe(map((response) => response.data === 'true'));
  }

  // Métodos de utilidad para cálculos
  calculateBalance(accountsReceivable: AccountsReceivable): number {
    return accountsReceivable.totalAmount - (accountsReceivable.paidAmount || 0);
  }

  getPaymentStatus(accountsReceivable: AccountsReceivable): 'paid' | 'partial' | 'pending' | 'overdue' {
    const balance = this.calculateBalance(accountsReceivable);
    const today = new Date();
    const dueDate = new Date(accountsReceivable.dueDate);

    if (balance <= 0) return 'paid';
    if (accountsReceivable.paidAmount > 0) return 'partial';
    if (dueDate < today) return 'overdue';
    return 'pending';
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'paid': return 'text-green-600';
      case 'partial': return 'text-yellow-600';
      case 'pending': return 'text-blue-600';
      case 'overdue': return 'text-red-600';
      default: return 'text-gray-600';
    }
  }
}