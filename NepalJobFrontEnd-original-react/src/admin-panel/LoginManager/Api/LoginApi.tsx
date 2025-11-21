import { loginUser } from "./LoginRequest";
import { LoginType } from "../LoginBody";
import { baseUrl } from "../../../utils/Constants";

export const loignUserApi = (body: LoginType) => {
  const url = baseUrl + "/login";
  return loginUser(url, body);
};
