import { useEffect, useState } from "react";
import { TypeVacancyCategory } from "../../VacancyManager/Types/VacancyTypes";
import { getAllVacancyCategory } from "../../VacancyManager/APis/VacancyCategory";
import Table, { ColumnsType } from "antd/es/table";
import { Button, Space } from "antd";

type editCategoryType = {
  setCategory: (category: TypeVacancyCategory | undefined) => void;
};
const EditCategory = ({ setCategory }: editCategoryType) => {
  const [vacancyCategory, setVacancyCategory] =
    useState<TypeVacancyCategory[]>();

  useEffect(() => {
    getAllVacancyCategory().then((res) => {
      setVacancyCategory(res.data);
    });
  }, []);

  const columns: ColumnsType<TypeVacancyCategory> = [
    {
      title: "S.N",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Category",
      dataIndex: "name",
      key: "name",
    },

    {
      title: "Edit",
      key: "edit",
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            onClick={() => {
              setCategory(record);
            }}
          >
            Edit
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Table
        columns={columns}
        dataSource={vacancyCategory}
        pagination={{
          pageSize: 5,
          hideOnSinglePage: true,
        }}
      />

      {/* <PaginationItem currentPage={setCurrent} pageSize={size} total={total} /> */}
    </>
  );
};

export default EditCategory;
