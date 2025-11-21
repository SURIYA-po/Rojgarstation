import { useNavigate } from "react-router";
import { TypeVacancy } from "../../../admin-panel/VacancyManager/Types/VacancyTypes";
import { saveVacancyByCompanyApi } from "../../../admin-panel/VacancyManager/APis/VacancyApi";
import SaveVacancyCompany from "../components/AddVacancy/SaveVacancy";
import { AllUrls } from "../../../utils/MyUrls";

const CompanyPanelSaveVacancyPage = () => {
  const navigate = useNavigate();
  const onSaveClicked = (data: TypeVacancy) => {
    saveVacancyByCompanyApi(data).then((res) => {
      navigate(`${AllUrls.urlEditCompanyVacancyPage_}${res.data.id}`);
    });
  };
  return <SaveVacancyCompany result={undefined} onFormSave={onSaveClicked} />;
};

export default CompanyPanelSaveVacancyPage;
