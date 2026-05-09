import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { QuestionService } from '../../services/question.service';

@Component({
  selector: 'app-add-question',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-question.component.html'
})
export class AddQuestionComponent {

  question = {
    questionTitle: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    rightAnswer: '',
    difficultylevel: 'Easy',
    category: ''
  };

  constructor(private questionService: QuestionService) {}

  submit() {

  // 🚨 FRONTEND VALIDATION
  if (
    !this.question.questionTitle ||
    !this.question.option1 ||
    !this.question.option2 ||
    !this.question.option3 ||
    !this.question.option4 ||
    !this.question.rightAnswer ||
    !this.question.category
  ) {
    alert("❌ Please fill all required fields!");
    return;
  }

  this.questionService.addQuestion(this.question)
    .subscribe({
      next: (res) => {
        console.log('SUCCESS:', res);
        alert('Question added successfully!');
        this.reset();
      },
      error: (err) => {
        console.error('ERROR:', err);
        alert('Failed to add question');
      }
    });
}

  reset() {
    this.question = {
      questionTitle: '',
      option1: '',
      option2: '',
      option3: '',
      option4: '',
      rightAnswer: '',
      difficultylevel: 'Easy',
      category: ''
    };
  }
}