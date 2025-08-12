import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentComponent } from '../student/student.component';
import { CoursesComponent } from '../courses/courses.component';

@Component({
  selector: 'app-teacher',
  standalone: true,
  imports: [CommonModule, StudentComponent, CoursesComponent],
  templateUrl: './teacher.component.html',
  styleUrls: ['./teacher.component.css']
})
export class TeacherComponent implements AfterViewInit {
  students = ['Ali', 'Aisha', 'Hassan'];
  selectedStudent: string = '';

  @ViewChild('studentNameInput') inputElement!: ElementRef;

  onStudentChosen(name: string) {
    this.selectedStudent = name;
  }

  addStudent(newName: string) {
    if (newName.trim()) {
      this.students.push(newName);
      this.inputElement.nativeElement.value = '';
    }
  }

  ngAfterViewInit() {
    console.log('Input element:', this.inputElement);
  }
}