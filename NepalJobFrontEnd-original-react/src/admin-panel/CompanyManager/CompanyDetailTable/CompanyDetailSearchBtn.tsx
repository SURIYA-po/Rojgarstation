import { Button, Input } from "antd";
import { GrRefresh } from "react-icons/gr";
import { TypeCompanyDetail } from "../Types/CompanyType";
import {
  getAllCompanyDetail,
  getByCompanyName,
  getCompanyById,
} from "../APIs/ApiCompanyDetail";

const { Search } = Input;
type ButtonType = {
  setData: (data: TypeCompanyDetail[]) => void;
};
const CompanyDetailSerachBtn = ({ setData }: ButtonType) => {
  const mapData = (res: any): void => {
    console.log(res.data);
    setData(
      res.data.map((pdf1: TypeCompanyDetail) => ({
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
          getAllCompanyDetail().then((res) => {
            mapData(res);
          });
        }}
      />

      <Search
        placeholder="Search By Id"
        onSearch={(a) => {
          getCompanyById(a).then((res) => {
            const companyDetails: TypeCompanyDetail[] = [];
            const companyDetail: TypeCompanyDetail = {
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
        placeholder="Search By Name"
        onSearch={(a) => {
          getByCompanyName(a).then((res) => {
            mapData(res);
          });
        }}
        enterButton
        style={{ width: "30%" }}
      />

      {/* <Search
        placeholder="Search By Title"
        onSearch={(a) => {
          searchByTitlePdf1(a).then((res) => {
            mapData(res);
          });
        }}
        enterButton
        style={{ width: "30%" }}
      /> */}
      {/* </Space> */}
    </div>
  );
};
export default CompanyDetailSerachBtn;
