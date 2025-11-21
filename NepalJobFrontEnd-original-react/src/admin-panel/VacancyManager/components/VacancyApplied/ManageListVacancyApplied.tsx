import { useEffect, useState } from "react";

import ListTableVacancyApplied from "./ListTableVacancyApplied";
import { TypeJobApplication } from "../../../VacancyApplication/Types/VacancyApplicationType";
import { MenuProps } from "antd";
import { getByVacancyApi } from "../../../VacancyApplication/Apis/VacancyApplicationApis";

type vacancyId = { id: number };
const ManageListVacancyApplied = ({ id }: vacancyId) => {
  const items: MenuProps["items"] = [
    { label: "Pending", key: "PENDING" },
    { label: "Applied", key: "APPLIED" },
    { label: "Accepted", key: "ACCEPTED" },
    { label: "Rejected", key: "REJECTED" },
  ];
  const [tableData, setTableData] = useState<TypeJobApplication[]>([]);
  useEffect(() => {
    getByVacancyApi(id).then((res) => {
      const TypeJobSeekerArray: TypeJobApplication[] = res.data.map(
        (pdf1: TypeJobApplication) => ({
          key: pdf1.id,
          ...pdf1,
        })
      );
      setTableData(TypeJobSeekerArray);
    });
  }, []);

  return (
    <>
      {/* <ListNav setData={setTableData} /> */}
      <ListTableVacancyApplied items={items} data={tableData} />
    </>
  );
};

export default ManageListVacancyApplied;
