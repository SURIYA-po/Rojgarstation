import { saveVacancyAdditionalInformationApi } from "../../APis/VacancyApi";
import { MenuOutlined } from "@ant-design/icons";
import { Button, Dropdown, message, Row, Col } from "antd";
import type { MenuProps } from "antd";
 // Replace with the correct API path
import { VacancyStatus } from "../../Types/VacancyTypes";
import { useEffect } from "react";

const vacancyStatusItems: MenuProps["items"] = [
  {
    label: "Activate",
    key: VacancyStatus.ACTIVE,
  },
  {
    label: "Deactivate",
    key: VacancyStatus.INACTIVE,
  },
  {
    label: "Complete",
    key: VacancyStatus.COMPLETED,
  },
];



type VacancyStatusDropdownProps = {
  vacancyId: number;
  currentStatus: VacancyStatus;
  tableRefresh: () => void;
};

const VacancyStatusDropdown = ({
  vacancyId,
  currentStatus,
  tableRefresh,
}: VacancyStatusDropdownProps) => {
  const changeVacancyStatus = (id: number, vacancyStatus: VacancyStatus) => {
    saveVacancyAdditionalInformationApi(id, vacancyStatus).then(() => {
      const currentDate = new Date();
      const dateString = currentDate.toISOString().split("T")[0];
      const timeString = currentDate.toLocaleTimeString();
      const dateTimeString = `${dateString} ${timeString}`;
      tableRefresh();


    });
  };

  const handleMenuClick: MenuProps["onClick"] = (e) => {
    if (e.key === currentStatus) {
      message.warning("Vacancy is already in this status.");

      return;
    }

    changeVacancyStatus(vacancyId, e.key as VacancyStatus);
    message.success("Vacancy status updated.");
 

  };

  const menuProps = {
    items: vacancyStatusItems,
    onClick: handleMenuClick,
  };

  return (
    <Row gutter={[8, 8]}>
      <Col>
        <Dropdown menu={menuProps} placement="bottom">
          <Button>
            <MenuOutlined />
          </Button>
        </Dropdown>
      </Col>
      
    </Row>
  );
};

export default VacancyStatusDropdown;
