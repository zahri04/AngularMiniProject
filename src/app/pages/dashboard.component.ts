import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { ApplicationStoreService } from '../services/application-store.service';
import { Application } from '../models/application.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  displayedColumns = ['reference', 'client', 'date', 'status', 'amount', 'actions'];
  applications$: Observable<Application[]>;

  constructor(private store: ApplicationStoreService) {
    this.applications$ = this.store.applications$;
  }

  deleteDraft(id: string) {
    this.store.delete(id);
  }
}
