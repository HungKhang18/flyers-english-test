
import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import type { Test } from '../../app.component';

@Component({
  selector: 'app-exam-view',
  templateUrl: './exam-view.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExamViewComponent {
  test = input.required<Test>();
  exit = output<void>();
}