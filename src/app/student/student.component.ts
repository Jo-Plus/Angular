import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent {
  @Input() name: string = '';
  @Output() studentSelected = new EventEmitter<string>();

  selectStudent() {
    this.studentSelected.emit(this.name);
  }
}