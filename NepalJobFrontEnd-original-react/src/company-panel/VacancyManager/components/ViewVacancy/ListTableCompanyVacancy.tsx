import { Button, Space, Table } from "antd";
import { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router";
import { AllUrls } from "../../../../utils/MyUrls";
import ViewVacancyDetailModal from "./ViewVacancyDetailModal";
import { TypeVacancy } from "../../../../admin-panel/VacancyManager/Types/VacancyTypes";
import AppliedCompanyVacancyModal from "../VacancyApplied/AppliedComapnyVacancyModal";

type fulldata = {
  data: TypeVacancy[];
};
const ListTableVacancyCompany = ({ data }: fulldata) => {
  const size = 4;
  const navigate = useNavigate();
  const columns: ColumnsType<TypeVacancy> = [
    {
      title: "Id",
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
      title: "Date Line",
      dataIndex: "dateLine",
      key: "dateLine",
    },

    {
      title: "Amount Paid",
      dataIndex: "amountPaid",
      key: "amountPaid",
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
              navigate(`${AllUrls.urlEditCompanyVacancyPage_}${record.id}`);
            }}
          >
            Edit
          </Button>
          <AppliedCompanyVacancyModal vacancyId={record.id} />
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

export default ListTableVacancyCompany;
