
import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';
import type { Test } from '../../app.component';

interface Question {
  id: string;
  status: 'correct' | 'incorrect';
}

interface Part {
  id: number;
  name: string;
  questions: Question[];
  totalQuestions: number;
  correctQuestions: number;
}

interface SkillSection {
  name: string;
  icon: 'listening' | 'speaking';
  parts: Part[];
  totalQuestions: number;
  correctQuestions: number;
}

@Component({
  selector: 'app-results-view',
  templateUrl: './results-view.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultsViewComponent {
  test = input.required<Test>();
  back = output<void>();
  retake = output<void>();

  showRetakeConfirmation = signal(false);

  // Mock data for the new detailed results view
  detailedResults: SkillSection[] = [
    {
      name: 'Nghe',
      icon: 'listening',
      correctQuestions: 20,
      totalQuestions: 28,
      parts: [
        {
          id: 1, name: 'Phần 1', correctQuestions: 6, totalQuestions: 7,
          questions: [
            { id: 'C1', status: 'correct' }, { id: 'C2', status: 'correct' }, { id: 'C3', status: 'incorrect' }, { id: 'C4', status: 'correct' }, { id: 'C5', status: 'correct' },
            { id: 'C6', status: 'correct' }, { id: 'C7', status: 'correct' }
          ]
        },
        {
          id: 2, name: 'Phần 2', correctQuestions: 4, totalQuestions: 5,
          questions: [
            { id: 'C8', status: 'correct' }, { id: 'C9', status: 'incorrect' }, { id: 'C10', status: 'correct' }, { id: 'C11', status: 'correct' }, { id: 'C12', status: 'correct' }
          ]
        },
        { 
          id: 3, name: 'Phần 3', correctQuestions: 5, totalQuestions: 5, 
          questions: [
            { id: 'C13', status: 'correct' }, { id: 'C14', status: 'correct' }, { id: 'C15', status: 'correct' }, { id: 'C16', status: 'correct' }, { id: 'C17', status: 'correct' }
          ]
        },
        {
          id: 4, name: 'Phần 4', correctQuestions: 5, totalQuestions: 5,
          questions: [
            { id: 'C18', status: 'correct' }, { id: 'C19', status: 'correct' }, { id: 'C20', status: 'correct' }, { id: 'C21', status: 'correct' }, { id: 'C22', status: 'correct' }
          ]
        },
        {
          id: 5, name: 'Phần 5', correctQuestions: 5, totalQuestions: 6,
          questions: [
            { id: 'C23', status: 'correct' }, { id: 'C24', status: 'correct' }, { id: 'C25', status: 'incorrect' }, { id: 'C26', status: 'correct' }, { id: 'C27', status: 'correct' },
            { id: 'C28', status: 'correct' }
          ]
        }
      ]
    },
    {
      name: 'Nói',
      icon: 'speaking',
      correctQuestions: 4,
      totalQuestions: 5,
      parts: []
    }
  ];

  confirmRetake(): void {
    this.retake.emit();
    this.showRetakeConfirmation.set(false);
  }
}