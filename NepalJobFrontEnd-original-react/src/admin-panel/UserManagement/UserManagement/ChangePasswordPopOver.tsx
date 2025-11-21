import Search from "antd/es/input/Search";

import { useState } from "react";
import { TypeUserDetail } from "../../CompanyManager/Types/CompanyType";
import { changeUserPasswordApi } from "../../LoginManager/Api/RegisterUtils/RegisterApi";

type ChangePasswrodButtonType = {
  id: number;
};

const ChangePasswrodButton = ({ id }: ChangePasswrodButtonType) => {
  const [searchText, setSearchText] = useState("");
  const onSearch = (value: string) => {
    const userDetail: TypeUserDetail = { id, password: value };
    changeUserPasswordApi(userDetail).then(() => {
      setSearchText("");
    });
  };
  return (
    <Search
      placeholder="Change Password"
      allowClear
      enterButton="Submit"
      value={searchText}
      onSearch={onSearch}
      onChange={(e) => setSearchText(e.target.value)}
    />
  );
};

export default ChangePasswrodButton;
