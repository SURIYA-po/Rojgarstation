import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  getVacancyByIdApi,
  saveVacancyByCompanyApi,
} from "../../../admin-panel/VacancyManager/APis/VacancyApi";
import { TypeVacancy } from "../../../admin-panel/VacancyManager/Types/VacancyTypes";
import SaveVacancyCompany from "../components/AddVacancy/SaveVacancy";

const EditCompanyVacancyPage = () => {
  const { id } = useParams();
  const [result, setResult] = useState<TypeVacancy>();
  useEffect(() => {
    getVacancyByIdApi(id === undefined ? "0" : id).then((res) => {
      const vacancyDetail: TypeVacancy = res.data;
      setResult(vacancyDetail);
    });
  }, []);
  const onDataReceived = (data: TypeVacancy) => {
    saveVacancyByCompanyApi({ ...data, id: Number(id) }).then((res) => {
      const vacancyDetail: TypeVacancy = res.data;
      setResult(vacancyDetail);
    });
  };

  return (
    <>
      <SaveVacancyCompany result={result} onFormSave={onDataReceived} />;
    </>
  );
};
export default EditCompanyVacancyPage;
