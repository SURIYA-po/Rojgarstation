import { useEffect, useState } from "react";
import { TypeCompanyDetail } from "../../CompanyManager/Types/CompanyType";
import { getAllCompanyDetail } from "../../CompanyManager/APIs/ApiCompanyDetail";
import CompanyDetailSerachBtn from "../../CompanyManager/CompanyDetailTable/CompanyDetailSearchBtn";
import ListTableCompany from "../../CompanyManager/CompanyDetailTable/ListTableCompany";

const CompanyDetailListPage = () => {
  const [tableData, setTableData] = useState<TypeCompanyDetail[]>([]);
  useEffect(() => {
    getAllCompanyDetail().then((res) => {
      const pdf1ListArray: TypeCompanyDetail[] = res.data.map(
        (pdf1: TypeCompanyDetail) => ({
          key: pdf1.id,
          ...pdf1,
        })
      );
      setTableData(pdf1ListArray);
    });
  }, []);

  return (
    <>
      {/* <ListNav setData={setTableData} /> */}
      <CompanyDetailSerachBtn setData={setTableData} />
      <ListTableCompany setData={setTableData} data={tableData} />
    </>
  );
};

export default CompanyDetailListPage;
