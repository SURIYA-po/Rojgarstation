import { Button, Space, Table } from "antd";
import { useState } from "react";
import { ColumnsType } from "antd/es/table";

import DeleteList from "./DeleteList";
import { TypeCompanyDetail } from "../Types/CompanyType";
import ViewDetailModal from "./ViewDetailModal";
import { useNavigate } from "react-router";
import { AllUrls } from "../../../utils/MyUrls";

type fulldata = {
  data: TypeCompanyDetail[];
  setData: (data: TypeCompanyDetail[]) => void;
};
const ListTableCompany = ({ data, setData }: fulldata) => {
  const size = 10;
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const columns: ColumnsType<TypeCompanyDetail> = [
    {
      title: "S.N",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Company Name",
      dataIndex: "companyName",
      key: "companyName",
    },
    {
      title: "Company Email",
      dataIndex: "companyEmail",
      key: "companyEmail",
    },
    {
      title: "Company Address",
      dataIndex: "companyAddress",
      key: "companyAddress",
    },

    {
      title: "Phone",
      dataIndex: "phoneNo",
      key: "phoneNo",
    },

    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <ViewDetailModal data={record} />
          <Button
            type="link"
            onClick={() => {
              navigate(`${AllUrls.urlEditCompanyDetail_}${record.id}`);
            }}
          >
            Edit
          </Button>
          <DeleteList
            id={record.id != undefined ? record.id.toString() : "0"}
            setTableLoading={setLoading}
            setData={setData}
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

export default ListTableCompany;
