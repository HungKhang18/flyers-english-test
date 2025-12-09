import { Component, ChangeDetectionStrategy, input, output, signal, computed } from '@angular/core';
import type { Test, User } from '../../app.component';

type RoleFilter = 'all' | User['role'];

@Component({
  selector: 'app-admin-view',
  templateUrl: './admin-view.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminViewComponent {
  tests = input.required<Test[]>();
  users = input.required<User[]>();
  close = output<void>();

  activeTab = signal<'tests' | 'users'>('tests');

  // User filter state
  searchTerm = signal('');
  roleFilter = signal<RoleFilter>('all');
  isRoleFilterOpen = signal(false);

  filteredUsers = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const role = this.roleFilter();
    
    return this.users().filter(user => {
      const matchesRole = role === 'all' || user.role === role;
      const matchesTerm = user.name.toLowerCase().includes(term) || user.email.toLowerCase().includes(term);
      return matchesRole && matchesTerm;
    });
  });


  // Stats for the cards
  totalTests = computed(() => this.tests().length);
  openTests = computed(() => this.tests().filter(t => t.status === 'in_progress').length);
  lockedTests = computed(() => this.tests().filter(t => t.status === 'not_started').length);
  completedTests = computed(() => this.tests().filter(t => t.status === 'completed').length);

  // Status mapping utility function
  getTestStatusInfo(status: Test['status']): { text: string; color: string; icon: string } {
    switch (status) {
      case 'completed':
        return { text: 'Hoàn thành', color: 'bg-orange-100 text-orange-500 border border-orange-200', icon: '⭐' };
      case 'in_progress':
        return { text: 'Đang mở khóa', color: 'bg-pink-100 text-pink-500 border border-pink-200', icon: '🔓' };
      case 'not_started':
        return { text: 'Đã khoá', color: 'bg-slate-100 text-slate-500 border border-slate-200', icon: '🔒' };
      default:
        return { text: 'UNKNOWN', color: 'bg-gray-100 text-gray-500 border border-gray-200', icon: '?' };
    }
  }
  
  getRoleInfo(role: User['role']): { text: string; color: string } {
     switch (role) {
      case 'admin':
        return { text: 'ADMIN', color: 'bg-purple-100 text-purple-600' };
      case 'teacher':
        return { text: 'GIÁO VIÊN', color: 'bg-sky-100 text-sky-600' };
      case 'student':
        return { text: 'HỌC SINH', color: 'bg-emerald-100 text-emerald-600' };
    }
  }

  getRoleDisplay(role: RoleFilter): { text: string; icon: string } {
    switch (role) {
      case 'student':
        return { text: 'Học sinh', icon: '🎓' };
      case 'teacher':
        return { text: 'Giáo viên', icon: '👩‍🏫' };
      case 'admin':
        return { text: 'Admin', icon: '🛡️' };
      default:
        return { text: 'Tất cả vai trò', icon: '' };
    }
  }

  // Method to switch tabs
  setActiveTab(tab: 'tests' | 'users') {
    this.activeTab.set(tab);
  }
  
  selectRoleFilter(role: RoleFilter) {
    this.roleFilter.set(role);
    this.isRoleFilterOpen.set(false);
  }

  handleSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }
}