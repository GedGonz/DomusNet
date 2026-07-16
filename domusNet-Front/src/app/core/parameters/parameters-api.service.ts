import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { ApiResponse } from '../api/api-response';
import { PageResponse } from '../api/page-response';
import { Parameter, ParameterPayload } from './parameter.models';
import { environment } from '@env/environment';

type ParameterPageResponse = PageResponse<Parameter> & { isLast?: boolean };

@Injectable({ providedIn: 'root' })
export class ParametersApiService {
  private readonly baseUrl = `${environment.apiUrl}/parameter`;

  constructor(private readonly http: HttpClient) {}

  getPage(page = 0, size = 10): Observable<ParameterPageResponse> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());

    return this.http
      .get<ApiResponse<ParameterPageResponse>>(this.baseUrl, { params })
      .pipe(map((response) => this.enrichPageResponse(response.data)));
  }

  getById(id: number): Observable<Parameter> {
    return this.http
      .get<ApiResponse<Parameter>>(`${this.baseUrl}/${id}`)
      .pipe(map((response) => response.data));
  }

  create(payload: ParameterPayload): Observable<Parameter> {
    return this.http
      .post<ApiResponse<Parameter>>(`${this.baseUrl}/save`, payload)
      .pipe(map((response) => response.data));
  }

  update(id: number, payload: ParameterPayload & { id: number; state?: Parameter['state'] }): Observable<Parameter> {
    return this.http
      .put<ApiResponse<Parameter>>(`${this.baseUrl}/update/${id}`, payload)
      .pipe(map((response) => response.data));
  }

  delete(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<string>>(`${this.baseUrl}/${id}`)
      .pipe(map(() => void 0));
  }

  private enrichPageResponse(data?: ParameterPageResponse): ParameterPageResponse {
    if (!data) {
      return {
        content: [],
        pageNumber: 0,
        pageSize: 0,
        totalElements: 0,
        totalPages: 0,
        last: true,
      };
    }

    if (typeof data.last === 'boolean') {
      return data;
    }

    return {
      ...data,
      last: Boolean(data.isLast),
    };
  }
}
