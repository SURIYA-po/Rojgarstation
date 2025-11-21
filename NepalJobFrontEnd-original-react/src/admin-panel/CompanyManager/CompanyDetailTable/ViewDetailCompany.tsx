import { Descriptions } from "antd";
import type { DescriptionsProps } from "antd";
import { TypeCompanyDetail } from "../Types/CompanyType";
import { getImageUrl } from "../../../utils/Constants";

type TypeViewDetailCompany = { data: TypeCompanyDetail };
const ViewDetailCompany = ({ data }: TypeViewDetailCompany) => {
  const items: DescriptionsProps["items"] = [
    {
      key: "-1",
      label: "File 1",
      children: (
        <img
          src={getImageUrl + data.filename}
          alt="avatar"
          style={{ width: "86px", height: "86px", borderRadius: "100%" }}
        />
      ),
    },
    {
      key: "0",
      label: "File 2",
      children: (
        <img
          src={
            getImageUrl +
            (data != undefined
              ? data.userDetail != undefined
                ? data.userDetail.filename
                : "No Image available"
              : "No Image available")
          }
          alt="avatar"
          style={{ width: "86px", height: "86px", borderRadius: "100%" }}
        />
      ),
    },
    {
      key: "1",
      label: "Company Name",
      children: data.companyName,
    },
    {
      key: "2",
      label: "Company Address",
      children: data.companyAddress,
    },
    {
      key: "3",
      label: "Company Email",
      children: data.companyEmail,
    },
    {
      key: "4",
      label: "Phone No.",
      children: data.phoneNo,
    },
    {
      key: "5",
      label: "Company Description",
      children: data.companyDescription,
      span: 2,
    },
  ];
  return <Descriptions title="User Info" bordered items={items} />;
};

export default ViewDetailCompany;
