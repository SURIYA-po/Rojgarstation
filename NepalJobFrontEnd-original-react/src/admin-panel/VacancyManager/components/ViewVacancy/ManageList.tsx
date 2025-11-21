import { useEffect, useState } from "react";
import Pdf1SearchBtn from "./VacancySearchBtn";

import { getVacancyByStatus } from "../../APis/VacancyApi";
import { Tabs } from "antd";
import ListTableVacancy from "./ListTableVacancy";
import { TypeVacancy, VacancyStatus } from "../../Types/VacancyTypes";

const ManageList = () => {
  const [tableData, setTableData] = useState<TypeVacancy[]>([]);
  const [counts, setCounts] = useState({
    pending: 0,
    active: 0,
    completed: 0,
  });

  // Function to fetch count for each status
  const fetchCounts = () => {
    Promise.all([
      getVacancyByStatus(VacancyStatus.INACTIVE),
      getVacancyByStatus(VacancyStatus.ACTIVE),
      getVacancyByStatus(VacancyStatus.COMPLETED),
    ]).then(([inactiveRes, activeRes, completedRes]) => {
      setCounts({
        pending: inactiveRes.data.length || 0,
        active: activeRes.data.length || 0,
        completed: completedRes.data.length || 0,
      });
    });
  };

  // Function to fetch data based on status
  const getByStatus = (status: VacancyStatus) => {
    getVacancyByStatus(status).then((res) => {
      const TypeVacancyArray: TypeVacancy[] = res.data.map(
        (vacancy: TypeVacancy) => ({
          key: vacancy.id,
          ...vacancy,
        })
      );
      setTableData(TypeVacancyArray);
    });
  };

  // Fetch counts and default data on component load
  useEffect(() => {
    fetchCounts();
    getByStatus(VacancyStatus.INACTIVE);
  }, []);

  return (
    <>
      <Tabs
        defaultActiveKey="1"
        type="card"
        size="large"
        onTabClick={(e) => {
          if (e === "1") {
            getByStatus(VacancyStatus.INACTIVE);
          }
          if (e === "2") {
            getByStatus(VacancyStatus.ACTIVE);
          }
          if (e === "3") {
            getByStatus(VacancyStatus.COMPLETED);
          }
        }}
        items={[
          {
            label: `Pending (${counts.pending})`,
            key: "1",
            children: (
              <Pdf1SearchBtn
                vacancyStatus={VacancyStatus.INACTIVE}
                setData={setTableData}
              />
            ),
          },
          {
            label: `Active (${counts.active})`,
            key: "2",
            children: (
              <Pdf1SearchBtn
                vacancyStatus={VacancyStatus.ACTIVE}
                setData={setTableData}
              />
            ),
          },
          {
            label: `Completed (${counts.completed})`,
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
      <ListTableVacancy setData={setTableData} data={tableData} />
    </>
  );
};

export default ManageList;
