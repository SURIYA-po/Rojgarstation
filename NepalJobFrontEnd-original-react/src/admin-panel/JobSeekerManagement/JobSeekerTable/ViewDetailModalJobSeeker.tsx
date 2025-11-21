import { useState } from "react";
import { Button, Modal } from "antd";
import { TypeJobSeeker } from "../Types/JobSeekerType";
import ViewDetailJobSeeker from "./ViewDetailJobSeeker";

type ViewDetailModalType = { data: TypeJobSeeker };
const ViewDetailModalJobSeeker = ({ data }: ViewDetailModalType) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="link" onClick={() => setOpen(true)}>
        View
      </Button>
      <Modal
        title="View Detail"
        centered
        open={open}
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        width={1000}
      >
        <ViewDetailJobSeeker data={data} />
      </Modal>
    </>
  );
};

export default ViewDetailModalJobSeeker;
