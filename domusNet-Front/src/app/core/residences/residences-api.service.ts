import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { Residence, ResidenceRequest } from './residence.models';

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
export class ResidencesApiService {
  private readonly baseUrl = `${environment.apiUrl}/residence`;

  constructor(private readonly http: HttpClient) {}

  getPage(page = 0, size = 10): Observable<PageResponse<Residence>> {
    const params = { page: page.toString(), size: size.toString() };
    return this.http
      .get<ApiResponse<PageResponse<Residence>>>(`${this.baseUrl}`, { params })
      .pipe(map((response) => response.data));
  }

  getById(id: number): Observable<Residence> {
    return this.http
      .get<ApiResponse<Residence>>(`${this.baseUrl}/${id}`)
      .pipe(map((response) => response.data));
  }

  create(residence: ResidenceRequest): Observable<Residence> {
    return this.http
      .post<ApiResponse<Residence>>(`${this.baseUrl}/save`, residence)
      .pipe(map((response) => response.data));
  }

  update(id: number, residence: ResidenceRequest & { id: number }): Observable<Residence> {
    return this.http
      .put<ApiResponse<Residence>>(`${this.baseUrl}/update/${id}`, residence)
      .pipe(map((response) => response.data));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<string>>(`${this.baseUrl}/${id}`)
      .pipe(map(() => void 0));
  }

  getAll(): Observable<Residence[]> {
    return this.getPage(0, 1000).pipe(map((response) => response.content));
  }
}