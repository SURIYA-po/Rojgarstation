package com.nepaljob.backend.role.service;

import com.nepaljob.backend.role.entity.PersonRole;

import java.util.List;

public interface PersonRoleService {

	List<PersonRole> getAll();


	PersonRole updateStatus(int id);

}
