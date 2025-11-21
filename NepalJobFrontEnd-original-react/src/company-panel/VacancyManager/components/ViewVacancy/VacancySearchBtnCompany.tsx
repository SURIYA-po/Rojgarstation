import { Button, Input } from "antd";
import { GrRefresh } from "react-icons/gr";
import {
  TypeVacancy,
  VacancyStatus,
} from "../../../../admin-panel/VacancyManager/Types/VacancyTypes";
import {
  getVacancyByCompanyByStatus,
  getVacancyByIdInList,
  getVacancyByName,
} from "../../../../admin-panel/VacancyManager/APis/VacancyApi";

const { Search } = Input;
type ButtonType = {
  setData: (data: TypeVacancy[]) => void;
  vacancyStatus: VacancyStatus;
};
const VacancySearchBtnCompany = ({ setData, vacancyStatus }: ButtonType) => {
  const mapData = (res: any): void => {
    console.log(res.data);
    setData(
      res.data.map((pdf1: TypeVacancy) => ({
        key: pdf1.id,
        ...pdf1,
      }))
    );
  };
  return (
    <div
      style={{
        background: "#EBE3E3",
        paddingTop: 7,
        paddingBottom: 7,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "55px",
      }}
    >
      {/* <Space style={{ display: "flex", width: "100%" }}> */}
      <label style={{ marginRight: 5 }}>All</label>
      <Button
        type="primary"
        style={{ marginRight: 10 }}
        shape="circle"
        icon={<GrRefresh />}
        onClick={() => {
          getVacancyByCompanyByStatus(vacancyStatus).then((res) => {
            mapData(res);
          });
        }}
      />

      <Search
        placeholder="Search By Id"
        onSearch={(a) => {
          getVacancyByIdInList(a, vacancyStatus).then((res) => {
            const companyDetails: TypeVacancy[] = [];
            const companyDetail: TypeVacancy = {
              key: res.data.id,
              ...res.data,
            };
            setData([...companyDetails, companyDetail]);
          });
        }}
        enterButton
        style={{ width: "20%", marginRight: 5 }}
      />
      <Search
        placeholder="Search By Title"
        onSearch={(a) => {
          getVacancyByName(a, vacancyStatus).then((res) => {
            mapData(res);
          });
        }}
        enterButton
        style={{ width: "30%" }}
      />

      {/* <Search
        placeholder="Search By Company"
        onSearch={(a) => {
          getVacancyByCompanyName(a, vacancyStatus).then((res) => {
            mapData(res);
          });
        }}
        enterButton
        style={{ width: "30%" }}
      /> */}
    </div>
  );
};
export default VacancySearchBtnCompany;
