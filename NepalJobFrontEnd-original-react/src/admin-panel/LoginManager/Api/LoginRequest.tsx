import axios from "axios";
import { message } from "antd";

import { LoginType } from "../LoginBody";
import { Ac, dispatch } from "../../../utils/GlobalState/GloabalStates";
import { headers } from "../../../utils/GlobalHelper/Header";
import { checkIfError } from "../../../utils/GlobalHelper/HandleApiError";

export const loginUser = async (url: string, body: LoginType) => {
  dispatch({ type: Ac.setDisableButton, payload: true });
  try {
    const res = await axios.post(url, body, headers());
    dispatch({ type: Ac.setDisableButton, payload: false });
    if (res.data.success == false) {
      message.error(res.data.message);
    } else {
      message.success("Login successful");
    }
    return res.data;
  } catch (error: unknown) {
    dispatch({ type: Ac.setDisableButton, payload: false });
    checkIfError(error);
  }
};
