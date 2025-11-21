import { Button, Input } from "antd";
import { GrRefresh } from "react-icons/gr";
import { JobSeekerStatus, TypeJobSeeker } from "../Types/JobSeekerType";
import {
  getByJobSeekerId,
  getJobApplicationbystatus,
  getJobApplicationBystatusandId,
  getJobApplicationBystatusandName,
  getJobSeekerByName,
  getJobSeekers,
  getJobSeekersByJobType,
} from "../Apis/ApiJobSeeker";

const { Search } = Input;

type JobSeekerSearchBtnProps = {
  setData: (data: TypeJobSeeker[]) => void;
  jobSeekerStatus: JobSeekerStatus;
};
type ButtonType = {
  setData: (data: TypeJobSeeker[]) => void;
};
const JobSeekerSearchBtn = ({ setData,jobSeekerStatus }: JobSeekerSearchBtnProps) => {
  const mapData = (res: any): void => {
    console.log(res.data);
    setData(
      res.data.map((item: any) => ({
        id: item.jobSeeker.id,
        name: item.jobSeeker.name,
        address: item.jobSeeker.address,
        phoneNo: item.jobSeeker.phoneNo,
        email: item.jobSeeker.email,
        jobDescription: item.jobDescription || "",
        entryDate: item.jobSeeker.entryDate,
        citizenship: item.jobSeeker.citizenship,
        agreementFile: item.jobSeeker.agreementFile,
        cvFile: item.cv,
        jobType: item.jobSeeker.jobType || "Not Specified",
        status: item.status,
      })
    )
  )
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
          getJobApplicationbystatus(jobSeekerStatus).then((res) => {
            mapData(res);
          });
        }}
      />

      <Search
        placeholder="Search By Id"
        onSearch={(a) => {
          getJobApplicationBystatusandId(jobSeekerStatus,Number(a)).then((res) => {
            // const companyDetails: TypeJobSeeker[] = [];
            // const companyDetail: TypeJobSeeker = {
            //   key: res.data.id,
            //   ...res.data,
            // };
            // setData([...companyDetails, companyDetail]);
            mapData(res);
          });
        }}
        enterButton
        style={{ width: "20%", marginRight: 5 }}
      />
      <Search
        placeholder="Search By Name"
        onSearch={(a) => {
         getJobApplicationBystatusandName (jobSeekerStatus,a).then((res) => {
            mapData(res);
          });
        }}
        enterButton
        style={{ width: "30%" }}
      />

      <Search
        placeholder="Search By Job"
        onSearch={(a) => {
          getJobSeekersByJobType(a).then((res) => {
            mapData(res);
          });
        }}
        enterButton
        style={{ width: "30%" }}
      />
      {/* </Space> */}
    </div>
  );
};
export default JobSeekerSearchBtn;
