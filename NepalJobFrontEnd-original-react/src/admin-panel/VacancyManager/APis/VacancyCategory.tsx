import { baseUrl } from "../../../utils/Constants";
import { getRequest, putRequest, saveRequest } from "../../../utils/Requests";
import { TypeVacancyCategory } from "../Types/VacancyTypes";

export const getAllVacancyCategory = () => {
  const url = baseUrl + `/vacancy/category`;
  return getRequest(url);
};

export const getAllActiveVacancyCategory = () => {
  const url = baseUrl + `/vacancy/category/active`;
  return getRequest(url);
};

export const saveVacancyCategory = (body: TypeVacancyCategory) => {
  const url = baseUrl + `/vacancy/category`;
  return saveRequest(url, body);
};

export const editVacancyCategory = (body: TypeVacancyCategory) => {
  const url = baseUrl + `/vacancy/category`;
  return putRequest(url, body);
};
