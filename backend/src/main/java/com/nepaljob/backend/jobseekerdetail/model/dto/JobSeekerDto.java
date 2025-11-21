package com.nepaljob.backend.jobseekerdetail.model.dto;

import com.nepaljob.backend.jobseekerdetail.model.entity.JobSeekerStatus;
import com.nepaljob.backend.userdetail.model.dto.UserDetailDto;
import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
public class JobSeekerDto {
    private int id;

    private String name;

    private String address;

    private String phoneNo;

    private String email;

    private String jobDescription;

    private String entryDate;

    private UserDetailDto entryBy;

    private String citizenship;

    private String agreementFile;

    private String cvFile;

    private String jobType;

    private JobSeekerStatus status;

}
