import { Component, ContentChild, ElementRef, AfterContentInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements AfterContentInit {
  @ContentChild('courseList') courseListElement!: ElementRef;

  ngAfterContentInit() {
    console.log('Projected course list:', this.courseListElement);
  }
}