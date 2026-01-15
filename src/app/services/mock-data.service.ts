import { Injectable } from '@angular/core';
import { Application } from '../models/application.model';
import { ApplicationStatus } from '../models/application-status.enum';
import { ActorRole } from '../models/actor-role.enum';
@Injectable({ providedIn: 'root' })
export class MockDataService {
  private readonly STORAGE_KEY = 'loan_applications';

  getApplications(): Application[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
    // Mock data
    const mockApps: Application[] = [
      {
        id: '1',
        reference: 'REF-100001',
        createdAt: new Date('2026-01-01'),
        applicant: {
          firstName: 'Alice',
          lastName: 'Dupont',
          cin: 'AA123456',
          phone: '0612345678',
          email: 'alice.dupont@email.com',
          monthlyIncome: 12000,
          monthlyCharges: 2000,
        },
        loanDetails: {
          propertyPrice: 2000000,
          downPayment: 400000,
          durationYears: 20,
          propertyType: 'Appartement',
        },
        documents: [],
        status: ApplicationStatus.DELIVERED,
        statusHistory: [{
          date: new Date('2026-01-01'),
          oldStatus: ApplicationStatus.DELIVERED,
          newStatus: ApplicationStatus.DELIVERED,
          actor: ActorRole.CLIENT,
        }],
      },
      {
        id: '2',
        reference: 'REF-100002',
        createdAt: new Date('2026-01-05'),
        applicant: {
          firstName: 'Bob',
          lastName: 'Martin',
          cin: 'BB654321',
          phone: '0698765432',
          email: 'bob.martin@email.com',
          monthlyIncome: 9000,
          monthlyCharges: 1500,
        },
        loanDetails: {
          propertyPrice: 1500000,
          downPayment: 300000,
          durationYears: 15,
          propertyType: 'House',
        },
        documents: [],
        status: ApplicationStatus.DRAFT,
        statusHistory: [{
          date: new Date('2026-01-05'),
          oldStatus: ApplicationStatus.DRAFT,
          newStatus: ApplicationStatus.DRAFT,
          actor: ActorRole.CLIENT,
        }],
      }
    ];
    this.saveApplications(mockApps);
    return mockApps;
  }

  saveApplications(applications: Application[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(applications));
  }

  addApplication(app: Application): void {
    const apps = this.getApplications();
    apps.push(app);
    this.saveApplications(apps);
  }

  updateApplication(app: Application): void {
    const apps = this.getApplications().map(a => a.id === app.id ? app : a);
    this.saveApplications(apps);
  }

  deleteApplication(id: string): void {
    const apps = this.getApplications().filter(a => a.id !== id);
    this.saveApplications(apps);
  }
}
