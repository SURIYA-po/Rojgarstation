package com.nepaljob.backend.companydetail.model.dto;

import com.nepaljob.backend.userdetail.model.dto.UserDetailDto;

import lombok.Getter;
import lombok.Setter;


@Getter
@Setter
public class CompanyDetailDto {

    private int id;

    private String companyName;

    private String companyAddress;

    private String companyEmail;

    private String companyDescription;

    private String phoneNo;

    private String filename;

    private String password;

    private UserDetailDto userDetail;
}
