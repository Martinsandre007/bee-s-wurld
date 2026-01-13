
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Book } from './state.service';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http: HttpClient = inject(HttpClient);
  private baseUrl = 'http://localhost/api'; // Default WAMP API path

  async getProfile() {
    return firstValueFrom(this.http.get<any>(`${this.baseUrl}/profile`));
  }

  async getBooks() {
    return firstValueFrom(this.http.get<Book[]>(`${this.baseUrl}/books`));
  }

  async getBook(id: string) {
    return firstValueFrom(this.http.get<Book>(`${this.baseUrl}/books/${id}`));
  }

  async saveBook(book: Book) {
    if (book.id === 'new') {
      return firstValueFrom(this.http.post<Book>(`${this.baseUrl}/books`, book));
    }
    return firstValueFrom(this.http.put<Book>(`${this.baseUrl}/books/${book.id}`, book));
  }

  async deleteBook(id: string) {
    return firstValueFrom(this.http.delete(`${this.baseUrl}/books/${id}`));
  }
}
