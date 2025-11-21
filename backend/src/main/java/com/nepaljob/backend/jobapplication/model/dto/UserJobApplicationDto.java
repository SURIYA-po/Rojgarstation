package com.nepaljob.backend.jobapplication.model.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserJobApplicationDto {
    private int vacancyId;

    private String name;

    private String address;

    private String phoneNo;

    private String email;

    private String cv;

    private String jobDescription;
}
