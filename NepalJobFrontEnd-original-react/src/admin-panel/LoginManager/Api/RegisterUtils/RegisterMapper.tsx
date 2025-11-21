import { TypeUserDetail } from "../../../CompanyManager/Types/CompanyType";
import { UserTypeWithKey } from "./RegisterBody";

export const mapTypeUserDetailToTypeUserDetailWithKey = (
  user: TypeUserDetail
): UserTypeWithKey => {
  return {
    ...user,
    key: user.id,
  };
};

export const mapTypeUserDetailWithKeyToTypeUserDetail = (
  user: UserTypeWithKey
): TypeUserDetail => {
  const { key, ...rest } = user;
  return rest;
};
