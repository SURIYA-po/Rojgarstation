import { baseUrl } from "../../../utils/Constants";
import { getRequest, saveRequest } from "../../../utils/Requests";
import { TypeJobApplication } from "../Types/VacancyApplicationType";

export const saveJobApplicationApi = (dto: TypeJobApplication) => {
  const url = baseUrl + "/job/application";
  return saveRequest(url, dto); // Using custom postRequest function
};

export const saveUserJobAplicationApi = (dto: any) => {
  const url = baseUrl + "/job/application/half";
  return saveRequest(url, dto); // Using custom postRequest function
};
export const changeStatusApi = (id: string | number, status: string) => {
  const url = `${baseUrl}/job/application/${id}/status?status=${status}`;
  return getRequest(url); // Using custom postRequest function
};

export const getByVacancyApi = (vacancyId: string | number) => {
  const url = `${baseUrl}/job/application/byVacancy/${vacancyId}`;
  return getRequest(url); // Using custom getRequest function
};

export const getByVacancyAndStatusApi = (vacancyId: string | number) => {
  const url = `${baseUrl}/job/application/byVacancyAndStatus/${vacancyId}`;
  return getRequest(url); // Using custom getRequest function
};
