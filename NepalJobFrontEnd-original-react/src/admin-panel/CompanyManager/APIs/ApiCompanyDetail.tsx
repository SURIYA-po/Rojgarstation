import { baseUrl } from "../../../utils/Constants";
import { getRequest, putRequest, saveRequest } from "../../../utils/Requests";
import { TypeCompanyDetail } from "../Types/CompanyType";

export const getAllCompanyDetail = () => {
  const url = baseUrl + `/company`;
  return getRequest(url);
};

export const saveCompanyDetail = (data: TypeCompanyDetail) => {
  const url = baseUrl + `/company`;
  return saveRequest(url, data);
};

export const edtiCompanyDetail = (data: TypeCompanyDetail) => {
  const url = baseUrl + `/company/edit`;
  return putRequest(url, data);
};

export const getCompanyById = (id: number | string) => {
  const url = baseUrl + `/company/id?id=` + id;
  return getRequest(url);
};

export const getByCompanyName = (name: string) => {
  const url = baseUrl + `/company/by/name?name=` + name;
  return getRequest(url);
};

export const deleteCompanyById = (id: number | string) => {
  const url = baseUrl + `/company/delete?id=` + id;
  return getRequest(url);
};
