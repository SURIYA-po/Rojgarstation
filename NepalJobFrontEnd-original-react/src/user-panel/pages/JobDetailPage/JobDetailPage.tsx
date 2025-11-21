import { useParams } from "react-router";
import { TypeVacancy } from "../../../admin-panel/VacancyManager/Types/VacancyTypes";
import { useEffect, useState } from "react";
import { getVacancyByIdApi } from "../../../admin-panel/VacancyManager/APis/VacancyApi";
import JobDetailComponent from "./JobDetailComponent";
import FootertBar from "../FooterBar";
import "../../css/bootstrap.min.css";
import "../../css/style.css";
import NavBarHome from "../NavBar";

const JobDetailPage = () => {
  const { id } = useParams();
  const [result, setResult] = useState<TypeVacancy>();
  useEffect(() => {
    getVacancyByIdApi(id === undefined ? "0" : id).then((res) => {
      const companyDetail: TypeVacancy = res.data;
      setResult(companyDetail);
      window.scroll(0, 500);
    });
  }, []);

  return (
    <>
      <div className="container-xxl bg-white p-0">
        <NavBarHome />
        <JobDetailComponent data={result} />;
        <FootertBar />
      </div>
    </>
  );
};

export default JobDetailPage;
