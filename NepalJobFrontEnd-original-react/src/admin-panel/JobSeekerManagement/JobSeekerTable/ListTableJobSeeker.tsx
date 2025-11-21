import { Button, Space, Table } from "antd";
import { useState } from "react";
import { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router";
import { AllUrls } from "../../../utils/MyUrls";
import { TypeJobSeeker } from "../Types/JobSeekerType";
import ViewDetailModalJobSeeker from "./ViewDetailModalJobSeeker";
import DeleteListJobSeeker from "./DeleteListJobSeeker";
import VacancyApplicationFormModal from "../../VacancyApplication/components/VacancyApplicationModal";
import JobSeekerApplicationsModal from "../JobSeekerApplicant/JobSeekerApplicationsModal";

type fulldata = {
  data: TypeJobSeeker[];
  setData: (data: TypeJobSeeker[]) => void;
};
const ListTableJobSeeker = ({ data, setData }: fulldata) => {
  console.log({data});
  const size = 10;
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const columns: ColumnsType<TypeJobSeeker> = [
    {
      title: "S.N",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Full Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },

    {
      title: "Job Type",
      dataIndex: "jobType",
      key: "jobType",
    },
    {
      title: "Status",
      dataIndex: "status",
      key:"status"
    },

    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <ViewDetailModalJobSeeker data={record} />
          <Button
            type="link"
            onClick={() => {
              navigate(`${AllUrls.urlEditJobSeeker_}${record.id}`);
            }}
          >
            Edit
          </Button>
          <DeleteListJobSeeker
            id={record.id != undefined ? record.id.toString() : "0"}
            setTableLoading={setLoading}
            setData={setData}
          />
          
          <JobSeekerApplicationsModal
            jobSeekerId={record.id != undefined ? record.id : 0}
          />
        </Space>
      ),
    },
  ];

  return (
    <>
    
      <Table
        loading={loading}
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

export default ListTableJobSeeker;
