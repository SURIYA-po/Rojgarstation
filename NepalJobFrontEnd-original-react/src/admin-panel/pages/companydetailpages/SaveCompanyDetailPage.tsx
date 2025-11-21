import { useNavigate } from "react-router";
import MainCompanySave from "../../CompanyManager/MainCompanySave";
import { TypeCompanyDetail } from "../../CompanyManager/Types/CompanyType";
import { saveCompanyDetail } from "../../CompanyManager/APIs/ApiCompanyDetail";
import { AllUrls } from "../../../utils/MyUrls";

const SaveCompanyDetailPage = () => {
  const navigate = useNavigate();
  const onFormSaveClicked = (data: TypeCompanyDetail) => {
    saveCompanyDetail(data).then((res) => {
      navigate(`${AllUrls.urlEditCompanyDetail_}${res.data.id}`);
    });
  };
  return <MainCompanySave result={undefined} onFormSave={onFormSaveClicked} />;
};

export default SaveCompanyDetailPage;
