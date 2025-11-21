package com.nepaljob.backend.userdetail.model.dto;

import com.nepaljob.backend.security1.securityutils.UserStatus;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
public class UserDetailDto {

    private int id;

    private String fullName;

    private String email;

    private String phoneNo;

    private String specialization;

    private String username;

    private String password;

    private UserStatus userStatus;

    private Date registerDate;

    private int personRoleId;

    private String personRole;

    private String filename;

    private boolean company;
}
