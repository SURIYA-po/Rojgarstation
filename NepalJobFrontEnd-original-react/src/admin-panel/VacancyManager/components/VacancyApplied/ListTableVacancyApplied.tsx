import { MenuProps, Space, Table } from "antd";
import { ColumnsType } from "antd/es/table";
import { TypeJobApplication } from "../../../VacancyApplication/Types/VacancyApplicationType";
import ViewDetailModalJobSeeker from "../../../JobSeekerManagement/JobSeekerTable/ViewDetailModalJobSeeker";
import VacancyAppliedDropdown from "./VacancyAppliedStatusDropdown";

type fulldata = {
  data: TypeJobApplication[];
  items: MenuProps["items"];
};
const ListTableVacancyApplied = ({ data, items }: fulldata) => {
  console.log(data);
  const size = 4;
  const columns: ColumnsType<TypeJobApplication> = [
    {
      title: "S.N",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Full Name",
      render: (_, record) => record.jobSeeker?.name,
      key: "name",
    },
    {
      title: "Address",
      render: (_, record) => record.jobSeeker?.address,
      key: "address",
    },
    {
      title: "phoneNo",
      render: (_, record) => record.jobSeeker?.phoneNo,
      key: "phoneNo",
    },

    {
      title: "Status",
      render: (_, record) => record.status,
      key: "status",
    },

    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          {record.jobSeeker != undefined ? (
            <ViewDetailModalJobSeeker data={record.jobSeeker} />
          ) : (
            ""
          )}
          <VacancyAppliedDropdown applicationId={record.id} items={items} />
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

export default ListTableVacancyApplied;
