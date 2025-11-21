import { useState } from "react";
import { Button, Modal } from "antd";
import JobSeekerApplicationsTable from "./JobSeekerApplicationsTable";

type ViewDetailModalType = { jobSeekerId: number | string };
const JobSeekerApplicationsModal = ({ jobSeekerId }: ViewDetailModalType) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="link" onClick={() => setOpen(true)}>
        Applications
      </Button>
      <Modal
        title="Applications"
        centered
        open={open}
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        width={1000}
      >
        <JobSeekerApplicationsTable id={jobSeekerId} />
      </Modal>
    </>
  );
};

export default JobSeekerApplicationsModal;
