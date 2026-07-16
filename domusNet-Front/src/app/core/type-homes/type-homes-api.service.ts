import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { TypeHome, TypeHomeRequest } from './type-home.models';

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
export class TypeHomesApiService {
  private readonly baseUrl = `${environment.apiUrl}/typeHome`;

  constructor(private readonly http: HttpClient) {}

  getPage(page = 0, size = 10): Observable<PageResponse<TypeHome>> {
    const params = { page: page.toString(), size: size.toString() };
    return this.http
      .get<ApiResponse<PageResponse<TypeHome>>>(`${this.baseUrl}`, { params })
      .pipe(map((response) => response.data));
  }

  getById(id: number): Observable<TypeHome> {
    return this.http
      .get<ApiResponse<TypeHome>>(`${this.baseUrl}/${id}`)
      .pipe(map((response) => response.data));
  }

  create(typeHome: TypeHomeRequest): Observable<TypeHome> {
    return this.http
      .post<ApiResponse<TypeHome>>(`${this.baseUrl}/save`, typeHome)
      .pipe(map((response) => response.data));
  }

  update(id: number, typeHome: TypeHomeRequest & { id: number }): Observable<TypeHome> {
    return this.http
      .put<ApiResponse<TypeHome>>(`${this.baseUrl}/update/${id}`, typeHome)
      .pipe(map((response) => response.data));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<string>>(`${this.baseUrl}/${id}`)
      .pipe(map(() => void 0));
  }

  getAll(): Observable<TypeHome[]> {
    return this.getPage(0, 1000).pipe(map((response) => response.content));
  }
}