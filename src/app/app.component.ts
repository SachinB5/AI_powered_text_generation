import {
  Component,
  computed,
  inject,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GeminiService } from './gemini.service';
import { NgxTypedJsModule } from 'ngx-typed-js';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    ReactiveFormsModule,
    CommonModule,
    NgxTypedJsModule,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  constructor() {}
  usertext = new FormControl('');
  response = '';
  error = '';
  isloading: boolean = false;
  private geminiService = inject(GeminiService);
  ngOnInit(): void {}

  onSearch() {
    this.isloading = true;
    this.geminiService.generateText$(this.usertext.value).subscribe({
      next: (text) => {
        this.isloading = false;
        this.response = text;
      },
      error: (err) => {
        this.error = err;
      },
      complete: () => {
        this.isloading = false;
      },
    });
  }
}
