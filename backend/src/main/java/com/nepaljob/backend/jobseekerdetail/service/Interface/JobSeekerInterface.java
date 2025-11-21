package com.nepaljob.backend.jobseekerdetail.service.Interface;

import com.nepaljob.backend.jobseekerdetail.model.dto.JobSeekerDto;
import com.nepaljob.backend.jobseekerdetail.model.entity.JobSeeker;

import java.util.ArrayList;
import java.util.List;

 public interface JobSeekerInterface {

     JobSeeker saveJobSeeker(JobSeekerDto dto);

     List<JobSeeker> findById(int id);

     List<JobSeeker> findAll();

     List<JobSeeker> getByName(String name);

     List<JobSeeker> getByJobType(String name);

     List<JobSeeker> getByEntryBy(String name);

     void deleteById(int id);

}
