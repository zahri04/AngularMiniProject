import { DocumentStatus } from "./document-status.enum";

export interface Document {
  id: string;
  type: string;              // ex: CIN, Bulletin de salaire
  fileName?: string;
  uploadDate?: Date;
  status: DocumentStatus;
  comment?: string;
}
