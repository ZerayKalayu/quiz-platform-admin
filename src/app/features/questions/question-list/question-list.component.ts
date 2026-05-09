import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuestionService } from '../../../services/question.service';
import { Question } from '../../../models/question.model';

@Component({
  selector: 'app-question-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './question-list.component.html',
  styleUrls: ['./question-list.component.css']
})
export class QuestionListComponent implements OnInit {

  private questionService = inject(QuestionService);
  private cdr = inject(ChangeDetectorRef);

  questions: Question[] = [];
  loading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.loadQuestions();
  }

  loadQuestions(): void {
    this.loading = true;
    this.error = null;

    this.questionService.getAllQuestions().subscribe({
      next: (data) => {
        console.log('DATA FROM API:', data);

        this.questions = data;

        // 🔥 force UI update (safe optional fix)
        this.cdr.detectChanges();

        this.loading = false;
      },
      error: (err) => {
        console.error('ERROR:', err);
        this.error = 'Failed to load questions';
        this.loading = false;
      }
    });
  }

  trackById(index: number, item: Question): number {
    return item.id ?? index;
  }
}