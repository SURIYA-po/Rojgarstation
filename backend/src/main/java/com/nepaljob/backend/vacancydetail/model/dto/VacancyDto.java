package com.nepaljob.backend.vacancydetail.model.dto;

import com.nepaljob.backend.category.model.dto.VacancyCategoryDto;
import com.nepaljob.backend.companydetail.model.dto.CompanyDetailDto;
import com.nepaljob.backend.userdetail.model.dto.UserDetailDto;

import com.nepaljob.backend.vacancydetail.model.entity.JobNature;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
public class VacancyDto {
    private int id;

    private String name;

    private String address;

    private String time;

    private JobNature jobNature;

    private int vacancyNo;

    private double salary;

    private Date dateLine;

    private String jobDescription;

    private String requirements;

    private String qualification;

    private VacancyStatus vacancyStatus;

    private Date entryDate;

    private double amountToBePaid;

    private VacancyCategoryDto vacancyCategory;

    private CompanyDetailDto companyDetail;

    private double amountPaid;

    private UserDetailDto entryBy;

    private String image;
}
