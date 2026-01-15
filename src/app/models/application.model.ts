import { Applicant } from './applicant.model';
import { LoanDetails } from './loan-details.model';
import { Document } from './document.model';
import { StatusHistory } from './status-history.model';
import { ApplicationStatus } from './application-status.enum';

export interface Application {
  id: string;
  reference: string;
  createdAt: Date;

  applicant: Applicant;
  loanDetails: LoanDetails;

  documents: Document[];

  status: ApplicationStatus;
  statusHistory: StatusHistory[];

  decisionComment?: string;   // motif de refus
  monthlyPayment?: number;    // calculé à l’offre
  interestRate?: number;
}
