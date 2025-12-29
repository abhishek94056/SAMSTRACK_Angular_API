import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {

  constructor(private http: HttpClient) { }

  // filteredAttendance(user: string, subjectId: number, date: string): Observable<any> {
  //   const apiUrl = `http://localhost:8080/attendance/get-attendance/${user}/${subjectId}/${date}`;
  //   return this.http.get(apiUrl);
  // }
  filteredAttendance(user: string, subjectId: number, date: string): Observable<any> {
  const apiUrl = `http://localhost:8080/attendance/faculty/${user}/subject/${subjectId}/date/${date}`;
  return this.http.get(apiUrl);
}


  allAttendance(): Observable<any> {
    const apiUrl = `http://localhost:8080/attendance/all`;
    return this.http.get(apiUrl);
  }


  saveAttendance(data: any): Observable<any> {
    const apiUrl = `http://localhost:8080/attendance/take`;
    return this.http.post(apiUrl, data);
  }

  downloadAttendancePdf(user: string, subjectId: number, date: string) {
  const url =
    `http://localhost:8080/attendance/report/pdf` +
    `?faculty=${user}&subjectId=${subjectId}&date=${date}`;

  return this.http.get(url, {
    responseType: 'blob'   // 👈 VERY IMPORTANT
  });
}

}
