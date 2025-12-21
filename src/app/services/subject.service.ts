import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubjectService {

  constructor(private http: HttpClient) { }

  addSubject(subject: any): Observable<any> {
    const apiUrl = "http://localhost:8080/subject/add";
    return this.http.post(apiUrl, subject);
  }

  allSubjects(): Observable<any> {
    const apiUrl = "http://localhost:8080/subject/all";
    return this.http.get(apiUrl);
  }

  getSubject(id: any): Observable<any> {
    const apiUrl = `http://localhost:8080/subject/${id}`;
    return this.http.get(apiUrl);
  }

  updateSubject(subject: any): Observable<any> {
    const apiUrl = "http://localhost:8080/subject/update";
    return this.http.put(apiUrl, subject);
  }

  deleteSubject(id: number): Observable<any> {
  const apiUrl = `http://localhost:8080/subject/${id}`;
  return this.http.delete(apiUrl);
}


}
