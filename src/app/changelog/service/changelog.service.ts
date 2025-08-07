import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ChangelogRawEntry, ChangelogResponse } from '../models/changelog.model';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ChangelogService {

  private baseURL = `${environment.url}admin/versions`;
  private baseURLUser = 'versions';
  httpClient = inject(HttpClient);

  constructor() {}


  /**
 *  Public GET /versions (No Auth Token)
 * Fetch changelog for platform like 'web' or 'mobile'
 */
  getPublicChangelog(platform: string = 'web'): Observable<ChangelogResponse> {
    return this.httpClient.get<ChangelogResponse>('https://dev-api.healthorbit.ai/api/v1/versions', {
      params: { platform },
      headers: {},
      withCredentials: false
    });
  }


    /**
   * ============================================================
   *  GET /versions
   * Fetch all version entries
   * ============================================================
   */
  getAllUserVersions(platform: string = 'web'): Observable<ChangelogResponse> {
    const url = `${environment.url}${this.baseURLUser}`;
    return this.httpClient.get<ChangelogResponse>(url, {
      params: { platform }
    });
  }


  /**
   * ============================================================
   *  GET /v1/admin/versions
   * Fetch all version entries (admin only — no platform filter)
   * ============================================================
   */

  listAllVersions(params: any = {}): Observable<ChangelogResponse> {
    return this.httpClient.get<ChangelogResponse>('https://dev-api.healthorbit.ai/api/v1/admin/versions', { params });
  }


  /**
   * ============================================================
   *  POST /v1/admin/versions/{id}
   * Update an existing version entry
   * 
   * @param id      - The ID of the version to update
   * @param payload - Partial payload containing version details
   * ============================================================
   */
  updateVersion(id: number, payload: Partial<ChangelogRawEntry>): Observable<any> {
    return this.httpClient.post(`https://dev-api.healthorbit.ai/api/v1/admin/versions/${id}`, payload);
  }

  /**
   * ============================================================
   *  POST /v1/admin/versions
   * Create a new version entry
   * 
   * @param payload - Payload containing new version details
   * ============================================================
   */
  createVersion(payload: Partial<ChangelogRawEntry>): Observable<any> {
    return this.httpClient.post('https://dev-api.healthorbit.ai/api/v1/admin/versions', payload);
  }

  /**
   * ============================================================
   *  POST /v1/admin/versions/{id}/delete
   * Delete a version entry
   * 
   * @param id - The ID of the version to delete
   * ============================================================
   */
  deleteVersion(id: number): Observable<any> {
    return this.httpClient.post(`https://dev-api.healthorbit.ai/api/v1/admin/versions/${id}/delete`, {});
  }
}