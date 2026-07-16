import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { Home, HomeRequest } from './home.models';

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
export class HomesApiService {
  private readonly baseUrl = `${environment.apiUrl}/home`;

  constructor(private readonly http: HttpClient) {}

  getPage(page = 0, size = 10): Observable<PageResponse<Home>> {
    const params = { page: page.toString(), size: size.toString() };
    return this.http
      .get<ApiResponse<PageResponse<Home>>>(`${this.baseUrl}`, { params })
      .pipe(map((response) => response.data));
  }

  getById(id: number): Observable<Home> {
    return this.http
      .get<ApiResponse<Home>>(`${this.baseUrl}/${id}`)
      .pipe(map((response) => response.data));
  }

  create(home: HomeRequest): Observable<Home> {
    return this.http
      .post<ApiResponse<Home>>(`${this.baseUrl}/save`, home)
      .pipe(map((response) => response.data));
  }

  update(id: number, home: HomeRequest & { id: number }): Observable<Home> {
    return this.http
      .put<ApiResponse<Home>>(`${this.baseUrl}/update/${id}`, home)
      .pipe(map((response) => response.data));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<string>>(`${this.baseUrl}/${id}`)
      .pipe(map(() => void 0));
  }

  getAll(): Observable<Home[]> {
    return this.getPage(0, 1000).pipe(map((response) => response.content));
  }
}