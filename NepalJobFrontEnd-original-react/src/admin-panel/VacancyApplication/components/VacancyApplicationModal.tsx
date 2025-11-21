import { useState } from "react";
import { Button, Modal } from "antd";
import { TypeJobSeeker } from "../../JobSeekerManagement/Types/JobSeekerType";
import VacancyApplicationForm from "./VacancyApplicationForm";

type ViewDetailModalType = { data: TypeJobSeeker };
const VacancyApplicationFormModal = ({ data }: ViewDetailModalType) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button type="link" onClick={() => setOpen(true)}>
        Apply
      </Button>
      <Modal
        title="Apply For Vacancy"
        centered
        open={open}
        onOk={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        width={1000}
      >
        <VacancyApplicationForm result={data} />
      </Modal>
    </>
  );
};

export default VacancyApplicationFormModal;
