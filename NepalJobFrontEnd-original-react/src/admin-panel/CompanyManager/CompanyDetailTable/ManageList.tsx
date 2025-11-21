import { useEffect, useState } from "react";
import ListTablePdf1 from "./ListTableCompany";
import Pdf1SearchBtn from "./CompanyDetailSearchBtn";
import { getAllCompanyDetail } from "../APIs/ApiCompanyDetail";
import { TypeCompanyDetail } from "../Types/CompanyType";

const ManageList = () => {
  const [tableData, setTableData] = useState<TypeCompanyDetail[]>([]);
  useEffect(() => {
    getAllCompanyDetail().then((res) => {
      const TypeCompanyDetailArray: TypeCompanyDetail[] = res.data.map(
        (pdf1: TypeCompanyDetail) => ({
          key: pdf1.id,
          ...pdf1,
        })
      );
      setTableData(TypeCompanyDetailArray);
    });
  }, []);

  return (
    <>
      {/* <ListNav setData={setTableData} /> */}
      <Pdf1SearchBtn setData={setTableData} />
      <ListTablePdf1 setData={setTableData} data={tableData} />
    </>
  );
};

export default ManageList;
