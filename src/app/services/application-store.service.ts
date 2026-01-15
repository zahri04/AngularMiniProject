import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Application } from '../models/application.model';
import { MockDataService } from './mock-data.service';

@Injectable({ providedIn: 'root' })
export class ApplicationStoreService {
  private applicationsSubject: BehaviorSubject<Application[]>;
  applications$: any;

  constructor(public mockData: MockDataService) {
    this.applicationsSubject = new BehaviorSubject<Application[]>(this.mockData.getApplications());
    this.applications$ = this.applicationsSubject.asObservable();
  }

  refresh() {
    this.applicationsSubject.next(this.mockData.getApplications());
  }

  add(app: Application) {
    this.mockData.addApplication(app);
    this.refresh();
  }

  update(app: Application) {
    this.mockData.updateApplication(app);
    this.refresh();
  }

  delete(id: string) {
    this.mockData.deleteApplication(id);
    this.refresh();
  }
}
