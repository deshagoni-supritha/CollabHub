import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UploadService {

  private apiUrl =
    'http://localhost:5000/api/upload';

  constructor(private http: HttpClient) {}

  uploadFile(formData: FormData) {

    return this.http.post(
      this.apiUrl,
      formData
    );

  }

}