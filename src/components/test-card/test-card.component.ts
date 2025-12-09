
import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import type { Test } from '../../app.component';

@Component({
  selector: 'app-test-card',
  templateUrl: './test-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestCardComponent {
  test = input.required<Test>();
  start = output<Test>();
  continue = output<Test>();
  viewResults = output<Test>();
}