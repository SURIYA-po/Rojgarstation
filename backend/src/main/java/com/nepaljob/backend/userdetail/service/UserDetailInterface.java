package com.nepaljob.backend.userdetail.service;

import com.nepaljob.backend.role.entity.PersonRole;
import com.nepaljob.backend.security1.securityutils.UserStatus;
import com.nepaljob.backend.userdetail.model.dto.UserDetailDto;
import com.nepaljob.backend.userdetail.model.entity.UserDetail;

import java.util.Collection;
import java.util.List;

public interface UserDetailInterface {

    UserDetail saveUser(UserDetailDto dto);

    UserDetail changeStatus(int id, UserStatus status);

    List<UserDetail> getAll();
    UserDetail getByLoggedInUser();

    UserDetail editUser(UserDetailDto dto);
    UserDetail changeRole(int userId, int roleId);

    UserDetail changePassword(UserDetailDto dto);

    UserDetail getUserByName(String name);
    List<UserDetail> getUserByPhoneNumber(String phone);

	Collection<UserDetail> getUsersByRole(PersonRole role);
}
