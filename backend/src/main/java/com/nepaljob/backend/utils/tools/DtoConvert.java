package com.nepaljob.backend.utils.tools;

import com.nepaljob.backend.role.dto.PersonRoleDto;
import com.nepaljob.backend.role.entity.PersonRole;
import com.nepaljob.backend.userdetail.model.dto.UserDetailDto;
import com.nepaljob.backend.userdetail.model.entity.UserDetail;


public class DtoConvert {

    public static PersonRoleDto convert(PersonRole entity) {
        PersonRoleDto dto = new PersonRoleDto();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setActive(entity.getIsActive());
        return dto;
    }

    public static UserDetailDto convert(UserDetail userDetail) {
        if (userDetail == null) {
            return null;
        }
        UserDetailDto userDetailDto = new UserDetailDto();
        userDetailDto.setId(userDetail.getId());
        userDetailDto.setFullName(userDetail.getFullName());
        userDetailDto.setEmail(userDetail.getEmail());
        userDetailDto.setPhoneNo(userDetail.getPhoneNo());
        userDetailDto.setSpecialization(userDetail.getSpecialization());
        userDetailDto.setUsername(userDetail.getUsername());
        userDetailDto.setUserStatus(userDetail.getUserStatus());
        userDetailDto.setFilename(userDetail.getFilename());
        userDetailDto.setRegisterDate(userDetail.getRegisterDate());
        if (userDetail.getPersonRole() != null) {
            userDetailDto.setPersonRoleId(userDetail.getPersonRole().getId());
            userDetailDto.setPersonRole(userDetail.getPersonRole().getName());
        }
        return userDetailDto;
    }

    public static UserDetail convert(UserDetailDto userDetailDto) {
        if (userDetailDto == null) {
            return null;
        }

        UserDetail userDetail = new UserDetail();
        userDetail.setId(userDetailDto.getId());
        userDetail.setFullName(userDetailDto.getFullName());
        userDetail.setEmail(userDetailDto.getEmail());
        userDetail.setPhoneNo(userDetailDto.getPhoneNo());
        userDetail.setSpecialization(userDetailDto.getSpecialization());
        userDetail.setUsername(userDetailDto.getUsername());
        userDetail.setUserStatus(userDetailDto.getUserStatus());
        userDetail.setFilename(userDetailDto.getFilename());
        if (userDetailDto.getPersonRoleId() != 0) {
            PersonRole personRole = new PersonRole();
            personRole.setId(userDetailDto.getPersonRoleId());
            userDetail.setPersonRole(personRole);
        }
        return userDetail;
    }

}
