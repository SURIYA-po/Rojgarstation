import { useState } from "react";
import { Button, Modal } from "antd";
import { TypeVacancy } from "../../Types/VacancyTypes";
import ViewDetailModal from "../../../CompanyManager/CompanyDetailTable/ViewDetailModal";
import ViewDetailVacancy from "./ViewDetailVacancy";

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
