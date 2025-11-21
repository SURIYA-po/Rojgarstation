import { Button, Space, Table } from "antd";
import { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router";
import { TypeVacancy } from "../../Types/VacancyTypes";
import { AllUrls } from "../../../../utils/MyUrls";
import ViewVacancyDetailModal from "./ViewVacancyDetailModal";

import AppliedVacancyModal from "../VacancyApplied/AppliedVacancyModal";
import VacancyStatusDropdown from "./VacanccyStatusDropdown";

type fulldata = {
  data: TypeVacancy[];
  setData: (data: TypeVacancy[]) => void;
};



const ListTableVacancy = ({ data }: fulldata) => {
  const size = 10;
  const navigate = useNavigate();
  const columns: ColumnsType<TypeVacancy> = [
    {
      title: "S.N",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Title",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Vacancy No.",
      dataIndex: "vacancyNo",
      key: "vacancyNo",
    },
    {
      title: "DeadLine",
      dataIndex: "dateLine",
      key: "dateLine",
    },

    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <ViewVacancyDetailModal data={record} />
          <Button
            type="link"
            onClick={() => {
              navigate(`${AllUrls.urlEditVacancyDetail_}${record.id}`);
            }}
          >
            Edit
          </Button>
          <VacancyStatusDropdown
  vacancyId={record.id}
  currentStatus={record.vacancyStatus}
  tableRefresh={() => {
    // Call a function to refresh the table, without passing any arguments
    console.log("Table refreshed.");
  }}
/>

          <AppliedVacancyModal vacancyId={record.id} />
        </Space>
      ),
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

export default ListTableVacancy;

