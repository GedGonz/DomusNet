import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { Voucher, VoucherRequest } from './voucher.models';

interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

interface PageResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class VouchersApiService {
  private readonly baseUrl = `${environment.apiUrl}/voucher`;

  constructor(private readonly http: HttpClient) {}

  getPage(page = 0, size = 10): Observable<PageResponse<Voucher>> {
    const params = { page: page.toString(), size: size.toString() };
    return this.http
      .get<ApiResponse<PageResponse<Voucher>>>(`${this.baseUrl}`, { params })
      .pipe(map((response) => response.data));
  }

  getById(id: number): Observable<Voucher> {
    return this.http
      .get<ApiResponse<Voucher>>(`${this.baseUrl}/${id}`)
      .pipe(map((response) => response.data));
  }

  create(voucher: VoucherRequest): Observable<Voucher> {
    // Siempre usar FormData ya que el backend espera @ModelAttribute
    const formData = this.buildFormData(voucher);
    return this.http
      .post<ApiResponse<Voucher>>(`${this.baseUrl}/save`, formData)
      .pipe(map((response) => response.data));
  }

  update(id: number, voucher: VoucherRequest & { id: number }): Observable<Voucher> {
    const formData = this.buildFormData(voucher);
    return this.http
      .put<ApiResponse<Voucher>>(`${this.baseUrl}/update/${id}`, formData)
      .pipe(map((response) => response.data));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<string>>(`${this.baseUrl}/${id}`)
      .pipe(map(() => void 0));
  }

  revert(id: number): Observable<string> {
    return this.http
      .get<ApiResponse<string>>(`${this.baseUrl}/revert/${id}`)
      .pipe(map((response) => response.data));
  }

  getAll(): Observable<Voucher[]> {
    return this.getPage(0, 1000).pipe(map((response) => response.content));
  }

  private buildFormData(voucher: VoucherRequest & { id?: number }): FormData {
    const formData = new FormData();
    
    if (voucher.id) {
      formData.append('id', voucher.id.toString());
    }
    formData.append('concept', voucher.concept);
    formData.append('amount', voucher.amount.toString());
    formData.append('numReference', voucher.numReference);
    formData.append('dateRecord', voucher.dateRecord);
    formData.append('periodInit', voucher.periodInit);
    formData.append('periodEnd', voucher.periodEnd);
    formData.append('typeVoucher', voucher.typeVoucher);
    
    // Enviar solo el ID de la vivienda - el backend debe resolver el objeto completo
    formData.append('home.id', voucher.home.id.toString());
    
    // Agregar archivo si existe
    if (voucher.resourceFile) {
      formData.append('resourceFile', voucher.resourceFile);
    }
    
    return formData;
  }
}