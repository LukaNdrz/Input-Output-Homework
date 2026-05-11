import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class ChildComponent {
  @Input() message = '';
  @Input() question = '';
  @Input() name = '';

  @Output() replied = new EventEmitter<string>();
  @Output() greeted = new EventEmitter<string>();

  reply() {
    this.replied.emit("I'm fine");
  }

  greet() {
    this.greeted.emit(`Hello, ${this.name}!`);
  }
}
