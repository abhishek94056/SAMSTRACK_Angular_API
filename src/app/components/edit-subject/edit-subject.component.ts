import { Component, OnInit } from '@angular/core';
import { SubjectService } from 'src/app/services/subject.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-subject',
  templateUrl: './edit-subject.component.html',
  styleUrls: ['./edit-subject.component.css']
})
export class EditSubjectComponent {
updateSubject() {
  this.subjectService.updateSubject(this.subject).subscribe(
    (res) => {
      alert("Subject updated successfully!");
    },
    (err) => {
      console.error(err);
      alert("Update failed!");
    }
  );
}


  subject: any;

  constructor(private subjectService: SubjectService, private activatedRoute: ActivatedRoute) {
    let id = activatedRoute.snapshot.paramMap.get('subjectid');
    this.getSubject(id)
  }


  getSubject(id: any) {
    this.subjectService.getSubject(id).subscribe((res) => {
      this.subject=res;
    })
  }



}
