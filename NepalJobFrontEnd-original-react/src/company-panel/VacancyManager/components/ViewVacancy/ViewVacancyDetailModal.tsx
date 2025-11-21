import { useState } from "react";
import { Button, Modal } from "antd";

import ViewDetailVacancy from "./ViewDetailVacancy";
import { TypeVacancy } from "../../../../admin-panel/VacancyManager/Types/VacancyTypes";
import ViewDetailModal from "../../../../admin-panel/CompanyManager/CompanyDetailTable/ViewDetailModal";

type ViewVacancyDetailModalType = { data: TypeVacancy };
const ViewVacancyDetailModal = ({ data }: ViewVacancyDetailModalType) => {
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
        Company Detail:{" "}
        {data.companyDetail != undefined ? (
          <ViewDetailModal data={data.companyDetail} />
        ) : (
          ""
        )}
        <ViewDetailVacancy data={data} />
      </Modal>
    </>
  );
};

export default ViewVacancyDetailModal;
