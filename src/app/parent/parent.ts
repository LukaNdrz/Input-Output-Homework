import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChildComponent } from '../child/child';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, FormsModule, ChildComponent],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class ParentComponent {
  parentText = 'Hello from Parent';
  question = 'How are you?';
  replyFromChild = '';
  userName = '';
  greetingFromChild = '';

  onReply(answer: string) {
    this.replyFromChild = answer;
  }

  onGreeting(greeting: string) {
    this.greetingFromChild = greeting;
  }
}
