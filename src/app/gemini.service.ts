import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class GeminiService {
  // Note: For production, keep your API key in an environment file or backend!
  private GEMINI_API_KEY = 'AIzaSyDa4FFb0TOIyQPN7AGwkh9TMQyvUL6sPVc';
  private API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${this.GEMINI_API_KEY}`;

  constructor(private http: HttpClient) {}

  generateText$(prompt: string | null): Observable<string> {
    if (!prompt) {
      return throwError(() => new Error('Prompt cannot be null or empty'));
    }

    const payload = {
      contents: [
        {
          parts: [
            { text: prompt }
          ]
        }
      ]
    };

    return this.http.post<any>(this.API_URL, payload).pipe(
      map(response => {
        console.log('Full Gemini Response:', response);

        // Navigating the response object to find the generated text
        const candidate = response.candidates?.[0];
        const text = candidate?.content?.parts?.[0]?.text;
        if (text) {
          return text;
        } else {
          throw new Error('Unexpected response format from Gemini API');
        }
      }),
      catchError(error => {
        console.error('Gemini API Error:', error);
        return throwError(() => new Error('Failed to generate text. Check your API key or network.'));
      })
    );
  }
}