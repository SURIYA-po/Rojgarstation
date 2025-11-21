import React from "react";
import { Button, message, Popconfirm } from "antd";
import {
  deleteCompanyById,
  getAllCompanyDetail,
} from "../APIs/ApiCompanyDetail";
import { TypeCompanyDetail } from "../Types/CompanyType";

const cancel = (e: React.MouseEvent<HTMLElement> | undefined) => {
  console.log(e);
};
type deleteBody = {
  id: string;
  setData: (data: TypeCompanyDetail[]) => void;
  setTableLoading: (data: boolean) => void;
};

const DeleteList = ({ id, setData, setTableLoading }: deleteBody) => {
  const confirm = () => {
    setTableLoading(true);
    deleteCompanyById(id).then(() => {
      getAllCompanyDetail().then((res) => {
        const pdf1ListArray: TypeCompanyDetail[] = res.data.map(
          (pdf1: TypeCompanyDetail) => ({
            key: pdf1.id,
            ...pdf1,
          })
        );
        message.success("Deleted Succesfully");
        setTableLoading(false);
        setData(pdf1ListArray);
      });
    });
  };

  return (
    <Popconfirm
      title="Delete the task"
      placement="left"
      description="Are you sure to delete this Itinerary?"
      onConfirm={confirm}
      onCancel={cancel}
      okText="Yes"
      cancelText="No"
    >
      <Button danger>Delete</Button>
    </Popconfirm>
  );
};

export default DeleteList;
