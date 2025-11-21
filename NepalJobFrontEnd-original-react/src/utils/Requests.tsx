import axios from "axios";
import { message } from "antd";
import { Ac, dispatch } from "./GlobalState/GloabalStates";
import { headers } from "./GlobalHelper/Header";
import { checkIfError } from "./GlobalHelper/HandleApiError";

export const saveRequest = async (url: string, body: any) => {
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

export const getRequest = async (url: string) => {
  try {
    const res = await axios.get(url, headers());
    return res.data;
  } catch (error: unknown) {
    checkIfError(error);
  }
};

export const putRequest = async (url: string, body: any) => {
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
