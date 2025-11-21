import { baseUrl } from "../../../utils/Constants";
import { getRequest, putRequest, saveRequest } from "../../../utils/Requests";
import { JobNature, TypeVacancy, VacancyStatus } from "../Types/VacancyTypes";

export const saveVacancyApi = (body: TypeVacancy) => {
  const url = baseUrl + `/vacancy`;
  return saveRequest(url, body);
};

export const saveVacancyByCompanyApi = (body: TypeVacancy) => {
  const url = baseUrl + `/vacancy/by/company`;
  return saveRequest(url, body);
};

export const saveVacancyAdditionalInformationApi = (
  id: number | string,
  status: VacancyStatus
) => {
  const url = `${baseUrl}/vacancy/${id}/status?status=${status}`;
  return putRequest(url, null); // Use null for no payload, if applicable
};


export const getVacancyByIdApi = (id: number | string) => {
  const url = baseUrl + `/vacancy?id=${id}`;
  return getRequest(url);
};

export const getVacancyByIdInList = (
  id: number | string,
  status: VacancyStatus
) => {
  const url = baseUrl + `/vacancy/by/id/?id=${id}&status=${status}`;
  return getRequest(url);
};

export const getVacancyByName = (name: string, status: VacancyStatus) => {
  const url = baseUrl + `/vacancy/all/by/name/?name=${name}&status=${status}`;
  return getRequest(url);
};

export const getVacancyByCompanyName = (
  name: string,
  status: VacancyStatus
) => {
  const url =
    baseUrl + `/vacancy/all/by/company/name/?name=${name}&status=${status}`;
  return getRequest(url);
};

export const getVacancyByEntryByName = (
  name: string,
  status: VacancyStatus
) => {
  const url =
    baseUrl + `/vacancy/all/by/entry/name/?name=${name}&status=${status}`;
  return getRequest(url);
};

export const getVacancyByStatus = (status: VacancyStatus) => {
  const url = baseUrl + `/vacancy/all/by/status?status=${status}`;
  return getRequest(url);
};

export const getVacancyByCompanyByStatus = (status: VacancyStatus) => {
  const url = baseUrl + `/vacancy/all/by/company/status?status=${status}`;
  return getRequest(url);
};

export const getVacancyByJobNature = (jobNature: JobNature) => {
  const url = baseUrl + `/vacancy/home/status?jobNature=${jobNature}`;
  return getRequest(url);
};

export const getVacancyByCategoryAndJobNature = (
  categoryId: number | string,
  jobNature: JobNature
) => {
  const url =
    baseUrl +
    `/vacancy/home/category/jobnature?id=${categoryId}&jobNature=${jobNature}`;
  return getRequest(url);
};

export const getVacancyByCategory = (categoryId: number | string) => {
  const url = baseUrl + `/vacancy/home/category?id=${categoryId}`;
  return getRequest(url);
};
