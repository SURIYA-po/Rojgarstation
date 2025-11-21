import { UserOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Button, Dropdown, message } from "antd";
import { changeStatusApi } from "../../../VacancyApplication/Apis/VacancyApplicationApis";

type user = { applicationId: number; items: MenuProps["items"] };
const VacancyAppliedDropdown = ({ applicationId, items }: user) => {
  const changeStatus = (id: number, userStatus: string) => {
    changeStatusApi(id, userStatus).then(() => {});
  };

  const handleMenuClick: MenuProps["onClick"] = (e) => {
    changeStatus(applicationId, e.key);
    message.success("Statues Changed Success");
  };

  const menuProps = {
    items,
    onClick: handleMenuClick,
  };

  return (
    <Dropdown menu={menuProps} placement="bottom">
      <Button>
        {" "}
        <UserOutlined />
      </Button>
    </Dropdown>
  );
};

export default VacancyAppliedDropdown;
