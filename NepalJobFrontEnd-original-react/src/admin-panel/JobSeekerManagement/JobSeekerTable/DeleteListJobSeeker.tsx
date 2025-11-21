import React from "react";
import { Button, message, Popconfirm } from "antd";
import { deleteByJobSeekerId, getJobSeekers } from "../Apis/ApiJobSeeker";
import { TypeJobSeeker } from "../Types/JobSeekerType";

const cancel = (e: React.MouseEvent<HTMLElement> | undefined) => {
  console.log(e);
};
type deleteBody = {
  id: string;
  setData: (data: TypeJobSeeker[]) => void;
  setTableLoading: (data: boolean) => void;
};

const DeleteListJobSeeker = ({ id, setData, setTableLoading }: deleteBody) => {
  const confirm = () => {
    setTableLoading(true);
    deleteByJobSeekerId(id).then(() => {
      getJobSeekers().then((res) => {
        const pdf1ListArray: TypeJobSeeker[] = res.data.map(
          (pdf1: TypeJobSeeker) => ({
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

export default DeleteListJobSeeker;
