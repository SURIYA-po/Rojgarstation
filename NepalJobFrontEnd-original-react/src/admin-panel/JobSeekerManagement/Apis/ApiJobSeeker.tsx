import { baseUrl } from "../../../utils/Constants";
import { getRequest, saveRequest } from "../../../utils/Requests";
import { JobSeekerStatus, TypeJobSeeker } from "../Types/JobSeekerType";

export const apiSaveJobSeeker = (data: TypeJobSeeker) => {
  const url = baseUrl + `/job/seeker`;
  return saveRequest(url, data);
};

export const getByJobSeekerId = (id: number | string) => {
  const url = baseUrl + `/job/seeker/id?id=` + id;
  return getRequest(url);
};

export const deleteByJobSeekerId = (id: number | string) => {
  const url = baseUrl + `/job/seeker/delete?id=` + id;
  return getRequest(url);
};

export const getJobSeekers = () => {
  const url = `${baseUrl}/job/seeker`;
  return getRequest(url);
};

export const getJobApplications =()=>{
  const url = `${baseUrl}/job/application/all`;
  return getRequest(url);
}

export const getJobApplicationbystatus =(status: JobSeekerStatus)=>{
  const url = `${baseUrl}/job/application/${status}`;
  return getRequest(url);
}
 

export const getJobApplicationBystatusandId =(status: JobSeekerStatus,id: number)=>{
  const url = `${baseUrl}/job/application/by-id/${id}/${status}`;
  return getRequest(url);
}



export const getJobApplicationBystatusandName =(status: JobSeekerStatus,name:string)=>{
  const url = `${baseUrl}/job/application/by-name/${name}/${status}`;
  return getRequest(url);
}


 


export const getJobSeekerByName = (name: string) => {
  const url = `${baseUrl}/job/seeker/name?name=${name}`;
  return getRequest(url);
};

export const getJobSeekersByJobType = (jobType: string) => {
  const url = `${baseUrl}/job/seeker/job/type?jobType=${jobType}`;
  return getRequest(url);
};

export const getJobSeekersByEntryBy = (name: string) => {
  const url = `${baseUrl}/job/seeker/entry/by?name=${name}`;
  return getRequest(url);
};

export const getApplicationByJobSeeker = (id: string | number) => {
  const url = `${baseUrl}/job/application/by/jobseeker/${id}`;
  return getRequest(url);
};
