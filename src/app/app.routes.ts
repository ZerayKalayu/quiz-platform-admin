import { Routes } from '@angular/router';
import { QuestionListComponent } from './features/questions/question-list/question-list.component';
import { QuizViewComponent } from './quizzes/quiz-view/quiz-view.component';
import { AddQuestionComponent } from './questions/add-question/add-question.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'questions',
    pathMatch: 'full'
  },
  {
    path: 'questions',
    component: QuestionListComponent
  },
  {
    path: 'quiz/:id',
    component: QuizViewComponent
  },
  {
    path: 'add-question',
    component: AddQuestionComponent
  }
];