import { ApplicationStatus } from "./application-status.enum";
import { ActorRole } from "./actor-role.enum";

export interface StatusHistory {
  date: Date;
  oldStatus: ApplicationStatus;
  newStatus: ApplicationStatus;
  actor: ActorRole;
}
