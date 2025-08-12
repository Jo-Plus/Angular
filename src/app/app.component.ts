import { Component } from '@angular/core';
import { TeacherComponent } from './teacher/teacher.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TeacherComponent],
  template: `<app-teacher></app-teacher>`,
  styles: []
})
export class AppComponent {}