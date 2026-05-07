import { Routes } from '@angular/router';
import { QuestionListComponent } from './features/questions/question-list/question-list.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'questions',
    pathMatch: 'full'
  },
  {
    path: 'questions',
    component: QuestionListComponent
  }
];