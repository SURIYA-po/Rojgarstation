import { Table } from "antd";
import { ColumnsType } from "antd/es/table";
import {
  TypeJobApplication,
  TypeJobApplicationWithKey,
} from "../../VacancyApplication/Types/VacancyApplicationType";
import { useEffect, useState } from "react";
import { getApplicationByJobSeeker } from "../Apis/ApiJobSeeker";

type fulldata = {
  id: string | number;
};
const JobSeekerApplicationsTable = ({ id }: fulldata) => {
  const mapyJobApplicaitonWithKey = (
    user: TypeJobApplication
  ): TypeJobApplicationWithKey => {
    return {
      ...user,
      key: user.id,
    };
  };

  const [data, setData] = useState<TypeJobApplicationWithKey[]>();
  const size = 4;
  useEffect(() => {
    getApplicationByJobSeeker(id).then((res) => {
      const userTypeWithData: TypeJobApplication[] = res.data;
      setData(userTypeWithData.map((user) => mapyJobApplicaitonWithKey(user)));
    });
  }, []);
  const columns: ColumnsType<TypeJobApplication> = [
    {
      title: "S.N",
      dataIndex: "id",
      key: "id",
    },

    {
      title: "Company",
      key: "company",
      render: (_, record) => record.vacancyDetail?.companyDetail?.companyName,
    },
    {
      title: "Vacancy Name",
      key: "vacancy",
      render: (_, record) => record.vacancyDetail?.name,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
  ];

  return (
    <>
      <Table
        columns={columns}
        dataSource={data}
        pagination={{
          pageSize: size,
          hideOnSinglePage: true,
        }}
      />

      {/* <PaginationItem currentPage={setCurrent} pageSize={size} total={total} /> */}
    </>
  );
};

export default JobSeekerApplicationsTable;
