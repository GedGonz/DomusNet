import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { Person, PersonRequest } from './person.models';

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
export class PersonsApiService {
  private readonly baseUrl = `${environment.apiUrl}/person`;

  constructor(private readonly http: HttpClient) {}

  getPage(page = 0, size = 10): Observable<PageResponse<Person>> {
    const params = { page: page.toString(), size: size.toString() };
    return this.http
      .get<ApiResponse<PageResponse<Person>>>(`${this.baseUrl}`, { params })
      .pipe(map((response) => response.data));
  }

  getById(id: number): Observable<Person> {
    return this.http
      .get<ApiResponse<Person>>(`${this.baseUrl}/${id}`)
      .pipe(map((response) => response.data));
  }

  create(person: PersonRequest): Observable<Person> {
    return this.http
      .post<ApiResponse<Person>>(`${this.baseUrl}/save`, person)
      .pipe(map((response) => response.data));
  }

  update(id: number, person: PersonRequest & { id: number }): Observable<Person> {
    return this.http
      .put<ApiResponse<Person>>(`${this.baseUrl}/update/${id}`, person)
      .pipe(map((response) => response.data));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<string>>(`${this.baseUrl}/${id}`)
      .pipe(map(() => void 0));
  }

  getAll(): Observable<Person[]> {
    return this.getPage(0, 1000).pipe(map((response) => response.content));
  }
}