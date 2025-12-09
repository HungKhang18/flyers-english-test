import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { TestCardComponent } from './components/test-card/test-card.component';
import { ExamViewComponent } from './components/exam-view/exam-view.component';
import { ResultsViewComponent } from './components/results-view/results-view.component';
import { AdminViewComponent } from './components/admin-view/admin-view.component';

export interface Test {
  id: number;
  title: string;
  series: string;
  testCode: string;
  duration: number;
  parts: number;
  attempts: number;
  status: 'completed' | 'in_progress' | 'not_started';
  timeLeft?: string;
  recentScore: number | null;
  averageScore: number | null;
  highScore: number | null;
  trend: 'up' | 'down' | 'stable';
}

export interface User {
  id: number;
  name: string;
  userId: string;
  email: string;
  role: 'admin' | 'teacher' | 'student';
  avatar: string;
}


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TestCardComponent, ExamViewComponent, ResultsViewComponent, AdminViewComponent],
})
export class AppComponent {
  currentView = signal<'list' | 'exam' | 'results'>('list');
  selectedTest = signal<Test | null>(null);
  showAdminModal = signal(false);

  tests = signal<Test[]>([
    {
      id: 1,
      title: 'Bài thi Tiếng Anh - DRIVE - Bài Thi 01',
      series: 'DRIVE01',
      testCode: 'VTEST 01',
      duration: 155,
      parts: 4,
      attempts: 14,
      status: 'completed',
      recentScore: 8.7,
      averageScore: 8.5,
      highScore: 9.8,
      trend: 'down',
    },
    {
      id: 2,
      title: 'Bài thi Tiếng Anh - DRIVE - Bài thi số 2',
      series: 'DRIVE02',
      testCode: 'VTEST 02',
      duration: 160,
      parts: 4,
      attempts: 9,
      status: 'in_progress',
      timeLeft: '45:20',
      recentScore: 0.0,
      averageScore: 0.0,
      highScore: 0.0,
      trend: 'up',
    },
    {
      id: 3,
      title: 'Speaking Practice K1 - Final',
      series: 'DRIVE03',
      testCode: 'VTEST 03',
      duration: 165,
      parts: 4,
      attempts: 14,
      status: 'not_started',
      recentScore: null,
      averageScore: null,
      highScore: null,
      trend: 'stable',
    },
    {
      id: 4,
      title: 'Vocabulary: Animals & Nature',
      series: 'DRIVE04',
      testCode: 'VTEST 04',
      duration: 170,
      parts: 4,
      attempts: 9,
      status: 'not_started',
      recentScore: null,
      averageScore: null,
      highScore: null,
      trend: 'stable',
    },
  ]);
  
  users = signal<User[]>([
    { id: 1, name: 'Bé Bi', userId: 'u1', email: 'bebi@flyers.vn', role: 'student', avatar: 'https://i.pravatar.cc/150?u=bebi' },
    { id: 2, name: 'Bé Na', userId: 'u2', email: 'bena@flyers.vn', role: 'student', avatar: 'https://i.pravatar.cc/150?u=bena' },
    { id: 3, name: 'Cô Giáo Nhi', userId: 'u3', email: 'nhi@flyers.vn', role: 'teacher', avatar: 'https://i.pravatar.cc/150?u=teacher1' },
    { id: 4, name: 'Admin Huy', userId: 'u4', email: 'huy@flyers.vn', role: 'admin', avatar: 'https://i.pravatar.cc/150?u=admin' },
    { id: 5, name: 'Tí Tèo', userId: 'u5', email: 'titeo@flyers.vn', role: 'student', avatar: 'https://i.pravatar.cc/150?u=titeo' },
  ]);

  filterStatus = signal<'all' | 'completed' | 'incomplete'>('all');

  totalTests = computed(() => this.tests().length);
  completedTests = computed(() => this.tests().filter(t => t.status === 'completed').length);
  incompleteTests = computed(() => this.tests().filter(t => t.status !== 'completed').length);

  filteredTests = computed(() => {
    const status = this.filterStatus();
    const allTests = this.tests();

    if (status === 'completed') {
      return allTests.filter(t => t.status === 'completed');
    }
    if (status === 'incomplete') {
      return allTests.filter(t => t.status !== 'completed');
    }
    return allTests; // 'all'
  });

  setFilter(status: 'all' | 'completed' | 'incomplete'): void {
    this.filterStatus.set(status);
  }

  handleStartOrContinue(test: Test): void {
    this.selectedTest.set(test);
    this.currentView.set('exam');
  }

  handleViewResults(test: Test): void {
    this.selectedTest.set(test);
    this.currentView.set('results');
  }

  goToList(): void {
    this.selectedTest.set(null);
    this.currentView.set('list');
  }

  handleRetakeTest(): void {
    this.currentView.set('exam');
  }

  openAdminModal(): void {
    this.showAdminModal.set(true);
  }
}