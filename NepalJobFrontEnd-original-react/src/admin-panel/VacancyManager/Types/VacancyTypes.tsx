import { MenuProps } from "antd";
import {
  TypeCompanyDetail,
  TypeUserDetail,
} from "../../CompanyManager/Types/CompanyType";

// Define enums
export enum JobNature {
  HALF_TIME = "HALF_TIME",
  FULL_TIME = "FULL_TIME",
}

export enum VacancyStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  COMPLETED = "COMPLETED",
}

export interface SetCount{
  count:number;
}

export interface TypeVacancyCategory {
  id: string | number;
  name?: string;
  icon?: string;
  totalVacancy?: number;
}

// Define interface for the main class
export interface TypeVacancy {
  id: number;
  name: string;
  address: string;
  time: string;
  jobNature: JobNature; //baki
  vacancyNo: number;
  salary: number;
  dateLine: Date;
  jobDescription: string;
  requirements: string;
  qualification: string;
  vacancyStatus: VacancyStatus;
  entryDate: Date;
  amountToBePaid: number;
  vacancyCategory?: TypeVacancyCategory;
  companyDetail?: TypeCompanyDetail;
  amountPaid?: number;
  entryBy?: TypeUserDetail;
  image?: string;
}

// Usage
export const vacancyExample: TypeVacancy = {
  id: 1,
  name: "Example Vacancy",
  address: "123 Main Street",
  time: "9:00 AM - 5:00 PM",
  jobNature: JobNature.FULL_TIME,
  vacancyNo: 5,
  salary: 50000,
  dateLine: new Date(),
  jobDescription: "Description of the job",
  requirements: "Requirements for the job",
  qualification: "Qualifications required",
  vacancyStatus: VacancyStatus.ACTIVE,
  entryDate: new Date(),
  amountToBePaid: 1000,
};

export const VacancyCategoryExample: MenuProps["items"] = [
  {
    label: "No Category",
    key: "0",
  },
];
