import axios from "axios";
import { TypeUserDetail } from "../../../CompanyManager/Types/CompanyType";
import { Ac, dispatch } from "../../../../utils/GlobalState/GloabalStates";
import { headers } from "../../../../utils/GlobalHelper/Header";
import { message } from "antd";
import { checkIfError } from "../../../../utils/GlobalHelper/HandleApiError";

export const saveUser = async (url: string, body: TypeUserDetail) => {
  dispatch({ type: Ac.setDisableButton, payload: true });
  try {
    const res = await axios.post(url, body, headers());
    dispatch({ type: Ac.setDisableButton, payload: false });
    message.success(res.data.message);
    return res.data;
  } catch (error: unknown) {
    dispatch({ type: Ac.setDisableButton, payload: false });
    checkIfError(error);
  }
};
export const editUser = async (url: string, body: TypeUserDetail) => {
  dispatch({ type: Ac.setDisableButton, payload: true });
  try {
    const res = await axios.put(url, body, headers());
    dispatch({ type: Ac.setDisableButton, payload: false });
    message.success(res.data.message);
    return res.data;
  } catch (error: unknown) {
    dispatch({ type: Ac.setDisableButton, payload: false });
    checkIfError(error);
  }
};

export const getLoggedInUser = async (url: string) => {
  try {
    const res = await axios.get(url, headers());
    // message.success(res.data.message);
    return res.data;
  } catch (error: unknown) {
    checkIfError(error);
  }
};

export const getAllUserRequest = async (url: string) => {
  try {
    const res = await axios.get(url, headers());
    // message.success(res.data.message);
    return res.data;
  } catch (error: unknown) {
    checkIfError(error);
  }
};
