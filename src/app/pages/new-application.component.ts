import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { ApplicationStoreService } from '../services/application-store.service';
import { v4 as uuidv4 } from 'uuid';
import { ApplicationStatus } from '../models/application-status.enum';
import { ActorRole } from '../models/actor-role.enum';
import { StatusHistory } from '../models/status-history.model';
  import { MatSelectModule } from '@angular/material/select';
@Component({
  selector: 'app-new-application',
  standalone: true,

  // ...existing code...
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatButtonModule, MatInputModule, MatSelectModule],
  templateUrl: './new-application.component.html',
  styleUrl: './new-application.component.scss',
})
export class NewApplicationComponent {

  form: any;

  constructor(private fb: FormBuilder, private store: ApplicationStoreService, private router: Router) {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      cin: ['', Validators.required],
      phone: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      monthlyIncome: [null, [Validators.required, Validators.min(1)]],
      monthlyCharges: [null, [Validators.required, Validators.min(0)]],
      propertyPrice: [null, [Validators.required, Validators.min(1)]],
      downPayment: [null, [Validators.required, Validators.min(0)]],
      durationYears: [null, [Validators.required, Validators.min(5), Validators.max(30)]],
      propertyType: ['Appartement', Validators.required],
    });
  }
  saveDraft() {
    if (this.form.valid) {
      this.store.add(this.createApplication(ApplicationStatus.DRAFT));
      this.router.navigate(['/dashboard']);
    }
  }

  submit() {
    if (this.form.valid) {
      this.store.add(this.createApplication(ApplicationStatus.DELIVERED));
      this.router.navigate(['/dashboard']);
    }
  }

  private createApplication(status: ApplicationStatus) {
    const value = this.form.value;
    return {
      id: uuidv4(),
      reference: 'REF-' + Math.floor(Math.random() * 1000000),
      createdAt: new Date(),
      applicant: {
        firstName: value.firstName!,
        lastName: value.lastName!,
        cin: value.cin!,
        phone: value.phone!,
        email: value.email!,
        monthlyIncome: value.monthlyIncome!,
        monthlyCharges: value.monthlyCharges!,
      },
      loanDetails: {
        propertyPrice: value.propertyPrice!,
        downPayment: value.downPayment!,
        durationYears: value.durationYears!,
        propertyType: value.propertyType! as 'Appartement' | 'House',
      },
      documents: [],
      status,
      statusHistory: [{
        date: new Date(),
        oldStatus: status,
        newStatus: status,
        actor: ActorRole.CLIENT,
      } as StatusHistory],
    };
  }
}
