import { useState } from "react";
import { Button, Modal } from "antd";
import { TypeCompanyDetail } from "../Types/CompanyType";
import ViewDetailCompany from "./ViewDetailCompany";

type ViewDetailModalType = { data: TypeCompanyDetail };
const ViewDetailModal = ({ data }: ViewDetailModalType) => {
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
        <ViewDetailCompany data={data} />
      </Modal>
    </>
  );
};

export default ViewDetailModal;
