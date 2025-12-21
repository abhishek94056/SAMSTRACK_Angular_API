import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private http: HttpClient) { }

  addStudent(student: any):Observable<any> {
    const apiUrl='http://localhost:8080/student/add';
    return this.http.post(apiUrl, student);
  }

  allStudent():Observable<any> {
    const apiUrl='http://localhost:8080/student/all';
    return this.http.get(apiUrl);
  }

  getStudentById(id: number):Observable<any> {
    const apiUrl=`http://localhost:8080/student/${id}`;
    return this.http.get(apiUrl);
  }

  updateStudent(student: any):Observable<any> {
    const apiUrl='http://localhost:8080/student/update';
    return this.http.put(apiUrl, student);
  }

 deleteStudent(id: number):Observable<any> {
    const apiUrl=`http://localhost:8080/student/${id}`;
    return this.http.delete(apiUrl,{responseType: 'text'});
  }

}
