import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as pdfjsLib from 'pdfjs-dist';
import * as mammoth from 'mammoth/mammoth.browser';

interface DocumentSection {
  page: number;
  text: string;
}

interface QuestionAnswer {
  question: string;
  answer: string;
  page: number;
}

@Component({
  selector: 'app-pdf-qa',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pdf-qa.component.html',
  styleUrl: './pdf-qa.component.css'
})
export class PdfQaComponent {

  fileName = '';
  fileType = '';
  totalPages = 0;
  loading = false;
  error = '';
  question = '';

  documentSections: DocumentSection[] = [];
  questions: QuestionAnswer[] = [];
  suggestedQuestions: string[] = [];

  constructor() {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      '/pdf.worker.min.mjs';
  }

  async onFileSelected(event: Event): Promise<void> {

    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    this.reset();

    const extension = file.name
      .split('.')
      .pop()
      ?.toLowerCase();

    if (!['pdf', 'docx'].includes(extension || '')) {
      this.error =
        'Please upload a PDF or Word (.docx) document.';
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      this.error = 'Maximum file size is 20 MB.';
      return;
    }

    this.fileName = file.name;
    this.fileType = extension || '';
    this.loading = true;

    try {

      if (extension === 'pdf') {
        await this.readPdf(file);
      }

      if (extension === 'docx') {
        await this.readWord(file);
      }

      if (!this.documentSections.some(s => s.text.trim())) {
        this.error = 'No readable text found in this document.';
        return;
      }

      this.generateQuestions();

    } catch (error) {

      console.error(error);

      this.error =
        'Unable to process this document.';

    } finally {

      this.loading = false;
      input.value = '';

    }
  }

  async readPdf(file: File): Promise<void> {

    const buffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(buffer)
    }).promise;

    this.totalPages = pdf.numPages;

    for (let i = 1; i <= pdf.numPages; i++) {

      const page = await pdf.getPage(i);
      const content = await page.getTextContent();

      const text = content.items
        .filter(item => 'str' in item)
        .map(item => ('str' in item ? item.str : ''))
        .join(' ');

      this.documentSections.push({
        page: i,
        text
      });
    }
  }

  async readWord(file: File): Promise<void> {

    const buffer = await file.arrayBuffer();

    const result = await mammoth.extractRawText({
      arrayBuffer: buffer
    });

    const text = result.value.trim();

    // Word text extraction does not preserve page numbers.
    this.totalPages = 0;

    this.documentSections = [{
      page: 0,
      text
    }];
  }

  generateQuestions(): void {

    this.suggestedQuestions = [];

    const seen = new Set<string>();

    for (const section of this.documentSections) {

      const sentences =
        section.text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];

      for (const sentence of sentences) {

        const cleaned = sentence.trim();

        if (cleaned.length < 45 || cleaned.length > 250) {
          continue;
        }

        const topic = cleaned
          .split(/\s+/)
          .slice(0, 7)
          .join(' ');

        const question =
          `What does the document say about "${topic}"?`;

        if (!seen.has(question)) {
          seen.add(question);
          this.suggestedQuestions.push(question);
        }

        if (this.suggestedQuestions.length >= 10) {
          return;
        }
      }
    }
  }

  askQuestion(value?: string): void {

    const query = (value || this.question).trim();

    if (!query || !this.documentSections.length) {
      return;
    }

    const result = this.findAnswer(query);

    this.questions.unshift({
      question: query,
      answer: result.text,
      page: result.page
    });

    this.question = '';
  }

  private findAnswer(query: string): {
    text: string;
    page: number;
  } {

    const stopWords = new Set([
      'what', 'where', 'when', 'which',
      'who', 'why', 'how', 'does',
      'the', 'this', 'that', 'about',
      'from', 'with', 'are', 'is',
      'and', 'for', 'can', 'you',
      'document', 'say'
    ]);

    const keywords = query
      .toLowerCase()
      .match(/[a-z0-9]+/g)
      ?.filter(word =>
        word.length > 2 && !stopWords.has(word)
      ) || [];

    if (!keywords.length) {
      return {
        text: 'Please ask a more specific question.',
        page: 0
      };
    }

    let bestScore = 0;
    let bestAnswer = '';
    let bestPage = 0;

    for (const section of this.documentSections) {

      const sentences =
        section.text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];

      for (const sentence of sentences) {

        const lower = sentence.toLowerCase();

        const score = keywords.reduce(
          (total, word) =>
            total + (lower.includes(word) ? 1 : 0),
          0
        );

        if (score > bestScore) {
          bestScore = score;
          bestAnswer = sentence.trim();
          bestPage = section.page;
        }
      }
    }

    if (!bestScore) {
      return {
        text: 'No relevant answer was found.',
        page: 0
      };
    }

    return {
      text: bestAnswer,
      page: bestPage
    };
  }

  reset(): void {
    this.fileName = '';
    this.fileType = '';
    this.totalPages = 0;
    this.error = '';
    this.question = '';
    this.documentSections = [];
    this.questions = [];
    this.suggestedQuestions = [];
  }
}