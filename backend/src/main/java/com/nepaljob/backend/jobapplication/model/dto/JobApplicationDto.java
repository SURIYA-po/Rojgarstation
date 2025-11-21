package com.nepaljob.backend.jobapplication.model.dto;

import com.nepaljob.backend.jobapplication.model.entity.JobApplicationStatus;
import com.nepaljob.backend.jobseekerdetail.model.dto.JobSeekerDto;
import com.nepaljob.backend.jobseekerdetail.model.entity.JobSeeker;
import com.nepaljob.backend.vacancydetail.model.dto.VacancyDto;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyDetail;
import lombok.Getter;
import lombok.Setter;

import javax.persistence.*;

@Getter
@Setter
public class JobApplicationDto {
    private int id;


    private VacancyDto vacancyDetail;


    private JobSeekerDto jobSeeker;

    private String cv;


    private String jobDescription;

    private JobApplicationStatus status;

    private int jobSeekerId;

    private int vacancyId;
}
