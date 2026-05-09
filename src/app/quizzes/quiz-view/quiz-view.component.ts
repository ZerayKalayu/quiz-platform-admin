import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuizService } from '../../services/quiz.service';

@Component({
  selector: 'app-quiz-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz-view.component.html'
})
export class QuizViewComponent implements OnInit {

  questions: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private quizService: QuizService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));
    console.log("Quiz ID:", id);

    this.quizService.getQuiz(id).subscribe({
      next: (data) => {
        console.log("RAW DATA:", data);

        this.questions = [...data]; // force new reference

        this.cd.detectChanges(); // force UI refresh
      },
      error: (err) => {
        console.error("API ERROR:", err);
      }
    });
  }
}