import { Descriptions } from "antd";
import type { DescriptionsProps } from "antd";
import { TypeVacancy } from "../../Types/VacancyTypes";

type TypeViewDetailVacancy = { data: TypeVacancy };
const ViewDetailVacancy = ({ data }: TypeViewDetailVacancy) => {
  const items: DescriptionsProps["items"] = [
    {
      key: "1",
      label: "Vacancy Title",
      children: data.name,
    },
    {
      key: "2",
      label: "Address",
      children: data.address,
    },
    {
      key: "3",
      label: "Time",
      children: data.time,
    },
    {
      key: "4",
      label: "Job Nature",
      children: data.jobNature,
    },
    {
      key: "5",
      label: "Vacancy No",
      children: data.vacancyNo,
    },
    {
      key: "6",
      label: "Salary",
      children: data.salary,
    },
    {
      key: "7",
      label: "Date Line",
      children: data.dateLine
        ? new Date(data.dateLine) instanceof Date
          ? new Date(data.dateLine).toDateString()
          : ""
        : "",
    },
    {
      key: "11",
      label: "Vacancy Category",
      children: data.vacancyCategory?.name,
    },
    {
      key: "12",
      label: "Entry By",
      children: data.entryBy?.fullName,
    },

    {
      key: "8",
      label: "Job Description",
      children: data.jobDescription,
      span: 3,
    },
    {
      key: "9",
      label: "Qualification",
      children: data.qualification,
      span: 3,
    },
    {
      key: "10",
      label: "Requirements",
      children: data.requirements,
    },
  ];
  return <Descriptions title="User Info" bordered items={items} />;
};

export default ViewDetailVacancy;
