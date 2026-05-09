import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Question } from '../models/question.model';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {

  //private readonly baseUrl = 'http://localhost:8081/question';
  private readonly baseUrl = 'http://192.168.0.140:8765/question-service/question';

  constructor(private http: HttpClient) {}

  // =========================
  // GET ALL QUESTIONS
  // =========================
  getAllQuestions(): Observable<Question[]> {
    return this.http.get<Question[]>(
      `${this.baseUrl}/allQuestions`
    );
  }

  // =========================
  // ADD QUESTION
  // =========================
  addQuestion(question: Question): Observable<string> {
    return this.http.post(
      `${this.baseUrl}/add`,
      question,
      { responseType: 'text' }
    );
  }

  // =========================
  // GET BY CATEGORY
  // =========================
  getQuestionsByCategory(category: string): Observable<Question[]> {
    return this.http.get<Question[]>(
      `${this.baseUrl}/category/${encodeURIComponent(category)}`
    );
  }

  // =========================
  // GENERATE QUIZ QUESTIONS
  // =========================
  generateQuiz(categoryName: string, numQuestions: number): Observable<number[]> {

    const params = new HttpParams()
      .set('categoryName', categoryName)
      .set('numQuestions', numQuestions.toString());

    return this.http.get<number[]>(
      `${this.baseUrl}/generate`,
      { params }
    );
  }
}