import { useNavigate } from "react-router";
import { saveVacancyApi } from "../../VacancyManager/APis/VacancyApi";
import { TypeVacancy } from "../../VacancyManager/Types/VacancyTypes";
import SaveVacancy from "../../VacancyManager/components/AddVacancy/SaveVacancy";
import { AllUrls } from "../../../utils/MyUrls";

const SaveVacancyPage = () => {
  const navigate = useNavigate();
  const onSaveClicked = (data: TypeVacancy) => {
    saveVacancyApi(data).then((res) => {
      navigate(`${AllUrls.urlEditVacancyDetail_}${res.data.id}`);
    });
  };
  return <SaveVacancy result={undefined} onFormSave={onSaveClicked} />;
};

export default SaveVacancyPage;
