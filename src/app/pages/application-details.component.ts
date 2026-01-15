import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApplicationStoreService } from '../services/application-store.service';
import { Application } from '../models/application.model';
import { ApplicationStatus } from '../models/application-status.enum';
import { ActorRole } from '../models/actor-role.enum';
import { DatePipe } from '@angular/common';
import { MatCard } from '@angular/material/card';
import { NgIf, NgFor, NgClass } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [DatePipe, MatCard, NgIf, NgFor, MatSelectModule, MatButtonModule],
  templateUrl: './application-details.component.html',
  styleUrl: './application-details.component.scss'
})
export class ApplicationDetailsComponent {
  private route = inject(ActivatedRoute);
  private store = inject(ApplicationStoreService);
  application?: Application;
  statuses = Object.values(ApplicationStatus);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const apps = this.store.mockData.getApplications();
      this.application = apps.find(app => app.id === id);
    }
  }

  updateStatus(newStatus: ApplicationStatus) {
    if (!this.application || this.application.status === newStatus) return;
    const oldStatus = this.application.status;
    this.application.status = newStatus;
    this.application.statusHistory.push({
      date: new Date(),
      oldStatus,
      newStatus,
      actor: ActorRole.CLIENT
    });
    this.store.update(this.application);
  }
}
