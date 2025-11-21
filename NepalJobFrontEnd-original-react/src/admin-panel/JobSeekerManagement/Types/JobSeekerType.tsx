import { TypeUserDetail } from "../../CompanyManager/Types/CompanyType";

export enum JobSeekerStatus {
  PENDING = "PENDING",
  APPLIED = "APPLIED",
  ACCEPTED = "ACCEPTED",
  REJECTED = "REJECTED",
}

export interface TypeJobSeeker {
  id?: number;
  name: string;
  address: string;
  phoneNo: string;
  email: string;
  jobDescription: string;
  entryDate?: string;
  entryBy?: TypeUserDetail;
  citizenship?: string;
  agreementFile?: string;
  cvFile: string;
  status?: JobSeekerStatus;
  jobType: string;
}
