import { TypeJobSeeker } from "../../JobSeekerManagement/Types/JobSeekerType";
import { TypeVacancy } from "../../VacancyManager/Types/VacancyTypes";

export enum JobApplicationStatus {
  pending,
  applied,
  accepted,
  rejected,
}

export interface TypeJobApplication {
  id: number;
  vacancyDetail?: TypeVacancy;
  jobSeeker?: TypeJobSeeker;
  cv?: string;
  jobDescription?: string;
  status?: JobApplicationStatus;
  jobSeekerId?: number;
  vacancyId?: number;
}

export interface TypeJobApplicationWithKey {
  id: number;
  key: number;
  vacancyDetail?: TypeVacancy;
  jobSeeker?: TypeJobSeeker;
  cv?: string;
  jobDescription?: string;
  status?: JobApplicationStatus;
  jobSeekerId?: number;
  vacancyId?: number;
}
