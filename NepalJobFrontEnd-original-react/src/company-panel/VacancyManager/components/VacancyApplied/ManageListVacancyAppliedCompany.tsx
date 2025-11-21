import { useEffect, useState } from "react";

import { MenuProps } from "antd";
import { TypeJobApplication } from "../../../../admin-panel/VacancyApplication/Types/VacancyApplicationType";
import { getByVacancyAndStatusApi } from "../../../../admin-panel/VacancyApplication/Apis/VacancyApplicationApis";
import ListTableVacancyApplied from "../../../../admin-panel/VacancyManager/components/VacancyApplied/ListTableVacancyApplied";

type vacancyId = { id: number };
const ManageListVacancyAppliedCompany = ({ id }: vacancyId) => {
  const items: MenuProps["items"] = [
    { label: "Accepted", key: "accepted" },
    { label: "Rejected", key: "rejected" },
  ];
  const [tableData, setTableData] = useState<TypeJobApplication[]>([]);
  useEffect(() => {
    getByVacancyAndStatusApi(id).then((res) => {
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

export default ManageListVacancyAppliedCompany;
