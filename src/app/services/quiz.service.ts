import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Quiz } from '../models/quiz.model';
import { QuestionWrapper } from '../models/question-wrapper.model';
import { QuizResponse } from '../models/quiz-response.model';
import { QuizCreateRequest } from '../models/quiz-create-request.model';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  // API Gateway URL
  private readonly baseUrl =
    'http://192.168.0.140:8765/quiz-service/quiz';

  constructor(private http: HttpClient) {}

  // =========================================
  // CREATE QUIZ
  // =========================================
  createQuiz(
    payload: QuizCreateRequest
  ): Observable<string> {

    return this.http.post(
      `${this.baseUrl}/create`,
      payload,
      { responseType: 'text' }
    );
  }

  // =========================================
  // GET QUIZ QUESTIONS BY QUIZ ID
  // Returns QuestionWrapper[]
  // =========================================
  getQuiz(
    id: number
  ): Observable<QuestionWrapper[]> {

    return this.http.get<QuestionWrapper[]>(
      `${this.baseUrl}/get/${id}`
    );
  }

  // =========================================
  // SUBMIT QUIZ RESPONSES
  // Returns SCORE
  // =========================================
  submitQuiz(
    id: number,
    responses: QuizResponse[]
  ): Observable<number> {

    return this.http.post<number>(
      `${this.baseUrl}/submit/${id}`,
      responses
    );
  }
}