import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { AttendanceService } from 'src/app/services/attendance.service';
import { SubjectService } from 'src/app/services/subject.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-view-all-attendance',
  templateUrl: './view-all-attendance.component.html',
  styleUrls: ['./view-all-attendance.component.css']
})
export class ViewAllAttendanceComponent implements OnInit {
  http: any;

  constructor(
    private subjectService: SubjectService,
    private userService: UserService,
    private attendanceService: AttendanceService
  ) { }

  subjects: any[] = [];
  users: any[] = [];
  attendanceRecords: any[] = [];

  selectedUser: string = '';
  selectedSubject: any;
  selectedDate: string = '';

  ngOnInit(): void {
    this.getSubjects();
    this.getUsers();
  }

  getSubjects() {
    this.subjectService.allSubjects().subscribe((res) => {
      this.subjects = res;
    });
  }

  getUsers() {
    this.userService.getAllFaculty().subscribe((res) => {
      this.users = res;
    })
  }

  changeUser(event: any) {
    this.selectedUser = event.target.value;

  }
  changeSubject(event: any) {
    this.selectedSubject = event.target.value;
  }

  changeDate(event: any) {
    this.selectedDate = event.target.value;
  }

  selectedStudents: any[] = [];
  isModalOpen: boolean = false;
  showStudents(students: any[]) {
    this.selectedStudents = students;
    this.isModalOpen = true;
    console.log(this.selectedStudents);
  }

  closeModal() {
    this.isModalOpen = false;
  }

  fetchAttendanceRecords() {
    this.attendanceService.filteredAttendance(this.selectedUser, this.selectedSubject, this.selectedDate).subscribe((res) => {
      this.attendanceRecords = res;
      if (this.attendanceRecords.length === 0) {
        alert("No attendance records found for the selected date");
      }
    })
  }

  fetchAllAttendanceRecords() {
    this.attendanceService.allAttendance().subscribe((res) => {
      this.attendanceRecords = res;
      if (this.attendanceRecords.length === 0) {
        alert("No attendance records found");
      }
    })
  }

  downloadPdf() {

  if (!this.selectedUser || !this.selectedSubject || !this.selectedDate) {
    alert("Please select Faculty, Subject and Date");
    return;
  }

  this.attendanceService
    .downloadAttendancePdf(
      this.selectedUser,
      this.selectedSubject,
      this.selectedDate
    )
    .subscribe((blob: Blob) => {

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'attendance-report.pdf';
      a.click();

      window.URL.revokeObjectURL(url);
    });
}

}
