import { Descriptions } from "antd";
import type { DescriptionsProps } from "antd";
import { baseUrl, getImageUrl } from "../../../utils/Constants";
import { TypeJobSeeker } from "../Types/JobSeekerType";

type TypeViewDetailCompany = { data: TypeJobSeeker };
const ViewDetailJobSeeker = ({ data }: TypeViewDetailCompany) => {
  const items: DescriptionsProps["items"] = [
    {
      key: "-1",
      label: "Aggrement",
      children: (
        <img
          src={getImageUrl + data.agreementFile}
          alt="No aggrement File"
          style={{ width: "86px", height: "86px" }}
        />
      ),
    },
    {
      key: "0",
      label: "Citizenship",
      children: (
        <img
          src={getImageUrl + data.citizenship}
          alt="No Citizenship"
          style={{ width: "86px", height: "86px" }}
        />
      ),
    },
    {
      key: "1",
      label: "Name",
      children: data.name,
    },
    {
      key: "2",
      label: " Address",
      children: data.address,
    },
    {
      key: "3",
      label: "Email",
      children: data.email,
    },
    {
      key: "4",
      label: "Phone No.",
      children: data.phoneNo,
    },
    {
      key: "5",
      label: "Entry Date",
      children: data.entryDate,
    },
    {
      key: "6",
      label: "Entry By",
      children: data.entryBy != null ? data.entryBy.fullName : "No entry",
    },
    {
      key: "7",
      label: "Status",
      children: data.status,
    },
    {
      key: "8",
      label: "Job Type",
      children: data.jobType,
    },

    {
      key: "9",
      label: "CV",
      children: (
        <a href={baseUrl + "/pdf/" + data.cvFile} target="blank">
          View CV
        </a>
      ),
      span: 2,
    },

    {
      key: "10",
      label: "Cover Letter",
      children: data.jobDescription,
      span: 2,
    },
  ];
  return <Descriptions title="User Info" bordered items={items} />;
};

export default ViewDetailJobSeeker;
