import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  login(user: any): Observable<any> {
    const apiUrl = "http://localhost:8080/user/login";

    return this.http.post(apiUrl, user);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user'); // or any other logic
  }




  registerUser(user: any): Observable<any> {
    const apiUrl = "http://localhost:8080/user/register";

    return this.http.post(apiUrl, user, { 'responseType': 'text' });

  }


  getAllUser(): Observable<any> {
    const apiUrl = "http://localhost:8080/user/all";
    return this.http.get(apiUrl);
  }

  getAllAdmins(): Observable<any> {
    const apiUrl = "http://localhost:8080/user/admin/all";
    return this.http.get(apiUrl);
  }

  getAllFaculty(): Observable<any> {
    const apiUrl = "http://localhost:8080/user/faculty/all";
    return this.http.get(apiUrl);
  }

  deleteUser(username: string): Observable<any> {
    const apiUrl = `http://localhost:8080/user/${username}`;
    return this.http.delete(apiUrl, { 'responseType': 'text' })
  }

  getUserByUsername(username: string): Observable<any> {
    const apiUrl = `http://localhost:8080/user/${username}`;

    return this.http.get(apiUrl);
  }


  updateUser(user: any): Observable<any> {
    const apiUrl = "http://localhost:8080/user/update";
    return this.http.put(apiUrl, user)
  }

}
