import { baseUrl } from "../../../../utils/Constants";
import { TypeUserDetail } from "../../../CompanyManager/Types/CompanyType";

import {
  saveUser,
  getLoggedInUser,
  editUser,
  getAllUserRequest,
} from "./RegisterRequest";

export const registerUserApi = (body: TypeUserDetail) => {
  const url = baseUrl + "/user";
  return saveUser(url, body);
};

export const editUserApi = (body: TypeUserDetail) => {
  const url = baseUrl + "/user";
  return editUser(url, body);
};

export const getByLoggedInUserApi = () => {
  const url = baseUrl + "/user/logged/detail";
  return getLoggedInUser(url);
};

export const getAllUserApi = () => {
  const url = baseUrl + "/user";
  return getAllUserRequest(url);
};

export const chageUserStatusApi = (id: number, status: string) => {
  const url =
    baseUrl + "/user/change/status?userId=" + id + "&status=" + status;
  return getAllUserRequest(url);
};

export const getAllPersonRoleApi = () => {
  const url = baseUrl + "/person/role";
  return getAllUserRequest(url);
};

export const chagneUserRoleApi = (userId: number, roleId: string) => {
  const url =
    baseUrl + "/user/change/role?userId=" + userId + "&roleId=" + roleId;
  return getAllUserRequest(url);
};

export const changeUserPasswordApi = (body: TypeUserDetail) => {
  const url = baseUrl + "/user/change/password";
  return saveUser(url, body);
};

// New API for searching user details by name
export const getUserDetailByNameApi = (name: string) => {
  const url = baseUrl + `/user/search/name?name=${encodeURIComponent(name)}`;
  return getAllUserRequest(url);
};

// New API for searching user details by phone number
export const getUserDetailByPhoneNumberApi = (phoneNumber: string) => {
  const url =
    baseUrl + `/user/search/phone?phone=${encodeURIComponent(phoneNumber)}`;
  return getAllUserRequest(url);
};
