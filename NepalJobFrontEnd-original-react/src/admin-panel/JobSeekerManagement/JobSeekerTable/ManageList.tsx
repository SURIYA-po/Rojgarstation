import { useEffect, useState } from "react";
import JobSeekerSearchBtn from "./JobSeekerSearchBtn";
import {getJobApplicationbystatus  } from "../Apis/ApiJobSeeker";
import { Tabs } from "antd";
import ListTableJobSeeker from "./ListTableJobSeeker";
import { TypeJobSeeker, JobSeekerStatus } from "../Types/JobSeekerType";

const ManageJobSeekerList = () => {
  const [tableData, setTableData] = useState<TypeJobSeeker[]>([]);
  const [counts, setCounts] = useState({
    pending: 0,
    applied: 0,
    accepted: 0,
    rejected: 0,
  });

  // Function to fetch count for each status
  const fetchCounts = () => {
    Promise.all([
      getJobApplicationbystatus (JobSeekerStatus.PENDING),
      getJobApplicationbystatus (JobSeekerStatus.APPLIED),
      getJobApplicationbystatus (JobSeekerStatus.ACCEPTED),
      getJobApplicationbystatus (JobSeekerStatus.REJECTED),
    ]).then(([pendingRes, appliedRes, acceptedRes, rejectedRes]) => {
      setCounts({
        pending: pendingRes.data.length || 0,
        applied: appliedRes.data.length || 0,
        accepted: acceptedRes.data.length || 0,
        rejected: rejectedRes.data.length || 0,
      });
    });
  };

  // Function to fetch data based on status
  const getByStatus = (status: JobSeekerStatus) => {
    getJobApplicationbystatus(status).then((res) => {
      const TypeJobSeekerArray: TypeJobSeeker[] = res.data.map(
        (item: any) => ({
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
      );
      setTableData(TypeJobSeekerArray);
    });
  };
  

  // Fetch counts and default data on component load
  useEffect(() => {
    fetchCounts();
    getByStatus(JobSeekerStatus.PENDING);
  }, []);

  return (
    <>
      <Tabs
        defaultActiveKey="1"
        type="card"
        size="large"
        onTabClick={(e) => {
          if (e === "1") {
            getByStatus(JobSeekerStatus.PENDING);
          }
          if (e === "2") {
            getByStatus(JobSeekerStatus.APPLIED);
          }
          if (e === "3") {
            getByStatus(JobSeekerStatus.ACCEPTED);
          }
          if (e === "4") {
            getByStatus(JobSeekerStatus.REJECTED);
          }
        }}
        items={[
          {
            label: `Pending (${counts.pending})`,
            key: "1",
            children: (
              <JobSeekerSearchBtn
                jobSeekerStatus ={JobSeekerStatus.PENDING}
                setData={setTableData}
              />
            ),
          },
          {
            label: `Applied (${counts.applied})`,
            key: "2",
            children: (
              <JobSeekerSearchBtn
                jobSeekerStatus={JobSeekerStatus.APPLIED}
                setData={setTableData}
              />
            ),
          },
          {
            label: `Accepted (${counts.accepted})`,
            key: "3",
            children: (
              <JobSeekerSearchBtn
                jobSeekerStatus={JobSeekerStatus.ACCEPTED}
                setData={setTableData}
              />
            ),
          },
          {
            label: `Rejected (${counts.rejected})`,
            key: "4",
            children: (
              <JobSeekerSearchBtn
                jobSeekerStatus={JobSeekerStatus.REJECTED}
                setData={setTableData}
              />
            ),
          },
        ]}
      />
      <ListTableJobSeeker setData={setTableData} data={tableData} />
    </>
  );
};

export default ManageJobSeekerList;
