import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { TypeCompanyDetail } from "../../CompanyManager/Types/CompanyType";
import {
  edtiCompanyDetail,
  getCompanyById,
} from "../../CompanyManager/APIs/ApiCompanyDetail";
import MainCompanySave from "../../CompanyManager/MainCompanySave";

const EditCompanyDetailPage = () => {
  const { id } = useParams();
  const [result, setResult] = useState<TypeCompanyDetail>();
  useEffect(() => {
    getCompanyById(id === undefined ? "0" : id).then((res) => {
      const companyDetail: TypeCompanyDetail = res.data;
      setResult(companyDetail);
    });
  }, []);
  const onDataReceived = (data: TypeCompanyDetail) => {
    edtiCompanyDetail({ ...data, id: Number(id) }).then((res) => {
      const companyDetail: TypeCompanyDetail = res.data;
      setResult(companyDetail);
    });
  };

  return (
    <>
      <MainCompanySave result={result} onFormSave={onDataReceived} />;
    </>
  );
};
export default EditCompanyDetailPage;
