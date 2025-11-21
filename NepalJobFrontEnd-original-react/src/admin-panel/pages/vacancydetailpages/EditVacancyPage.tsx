import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { TypeVacancy } from "../../VacancyManager/Types/VacancyTypes";
import {
  getVacancyByIdApi,
  saveVacancyApi,
} from "../../VacancyManager/APis/VacancyApi";
import SaveVacancy from "../../VacancyManager/components/AddVacancy/SaveVacancy";

const EditVacancyPage = () => {
  const { id } = useParams();
  const [result, setResult] = useState<TypeVacancy>();
  useEffect(() => {
    getVacancyByIdApi(id === undefined ? "0" : id).then((res) => {
      const vacancyDetail: TypeVacancy = res.data;
      setResult(vacancyDetail);
    });
  }, []);
  const onDataReceived = (data: TypeVacancy) => {
    saveVacancyApi({ ...data, id: Number(id) }).then((res) => {
      const vacancyDetail: TypeVacancy = res.data;
      setResult(vacancyDetail);
    });
  };

  return (
    <>
      <SaveVacancy result={result} onFormSave={onDataReceived} />;
    </>
  );
};
export default EditVacancyPage;
