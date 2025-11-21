import { useState } from "react";
import { Button, Modal } from "antd";
import ManageListVacancyApplied from "./ManageListVacancyApplied";

type ViewDetailModalType = { vacancyId: number };
const AppliedVacancyModal = ({ vacancyId }: ViewDetailModalType) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="link" onClick={() => setOpen(true)}>
        Applications
      </Button>
      <Modal
        title="View Detail"
        centered
        open={open}
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        width={1000}
      >
        <ManageListVacancyApplied id={vacancyId} />
      </Modal>
    </>
  );
};

export default AppliedVacancyModal;
