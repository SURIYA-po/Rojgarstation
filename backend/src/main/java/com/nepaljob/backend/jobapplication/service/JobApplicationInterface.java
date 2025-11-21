package com.nepaljob.backend.jobapplication.service;

import com.nepaljob.backend.jobapplication.model.dto.JobApplicationDto;
import com.nepaljob.backend.jobapplication.model.dto.UserJobApplicationDto;
import com.nepaljob.backend.jobapplication.model.entity.JobApplication;
import com.nepaljob.backend.jobapplication.model.entity.JobApplicationStatus;

import java.util.List;

public interface JobApplicationInterface {

    JobApplication saveJobApplication(JobApplicationDto dto);

    JobApplication saveJobApplication(UserJobApplicationDto dto);

    JobApplication changeStatus(int id, JobApplicationStatus status);

    List<JobApplication> getByVacancy(int vacancyId);

    List<JobApplication> getByVacancyAndStatus(int vacancyId);
    
    List<JobApplication> getByJobSeeker(int jobSeekerId);

	List<JobApplication> getAllJobApplications();

	List<JobApplication> getApplicationsByStatus(JobApplicationStatus status);

	List<JobApplication> getApplicationsByIdAndStatus(int id, JobApplicationStatus status);

	List<JobApplication> getApplicationsByNameAndStatus(String name, JobApplicationStatus status);
}
