import { useEffect, useState } from "react";
import Pdf1SearchBtn from "./VacancySearchBtnCompany";

import { Tabs } from "antd";
import ListTableVacancyCompany from "./ListTableCompanyVacancy";
import {
  TypeVacancy,
  VacancyStatus,
} from "../../../../admin-panel/VacancyManager/Types/VacancyTypes";
import { getVacancyByCompanyByStatus } from "../../../../admin-panel/VacancyManager/APis/VacancyApi";

const ManageListCompany = () => {
  const [tableData, setTableData] = useState<TypeVacancy[]>([]);
  const getByStatus = (status: VacancyStatus) => {
    getVacancyByCompanyByStatus(status).then((res) => {
      const TypeVacancyArray: TypeVacancy[] = res.data.map(
        (pdf1: TypeVacancy) => ({
          key: pdf1.id,
          ...pdf1,
        })
      );
      setTableData(TypeVacancyArray);
    });
  };
  useEffect(() => {
    getByStatus(VacancyStatus.INACTIVE);
  }, []);

  return (
    <>
      <Tabs
        defaultActiveKey="1"
        type="card"
        size="large"
        onTabClick={(e) => {
          if (e == "1") {
            getByStatus(VacancyStatus.INACTIVE);
          }
          if (e == "2") {
            getByStatus(VacancyStatus.ACTIVE);
          }
          if (e == "3") {
            getByStatus(VacancyStatus.COMPLETED);
          }

          // getByStatus(VacancyStatus.INACTIVE);
        }}
        items={[
          {
            label: "Pending",
            key: "1",
            children: (
              <Pdf1SearchBtn
                vacancyStatus={VacancyStatus.INACTIVE}
                setData={setTableData}
              />
            ),
          },
          {
            label: "Active",
            key: "2",
            children: (
              <Pdf1SearchBtn
                vacancyStatus={VacancyStatus.ACTIVE}
                setData={setTableData}
              />
            ),
          },
          {
            label: "Completed",
            key: "3",
            children: (
              <Pdf1SearchBtn
                vacancyStatus={VacancyStatus.COMPLETED}
                setData={setTableData}
              />
            ),
          },
        ]}
      />
      {/* <ListNav setData={setTableData} /> */}
      <ListTableVacancyCompany data={tableData} />
    </>
  );
};

export default ManageListCompany;
