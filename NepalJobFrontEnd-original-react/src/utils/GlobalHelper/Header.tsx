import { AxiosRequestConfig } from "axios";
import { LoginTypeSuccess } from "../../admin-panel/LoginManager/LoginBody";
import { localStorageLoginSuccess } from "../LocalStorageConstant";

export const getToken = (): string => {
  const userData = localStorage.getItem(localStorageLoginSuccess);
  if (userData != null) {
    const parsedUserData: LoginTypeSuccess = JSON.parse(userData);
    return parsedUserData.token;
  } else {
    return "null";
  }
};

export const headers = (): AxiosRequestConfig => ({
  headers: { Authorization: getToken() },
});
