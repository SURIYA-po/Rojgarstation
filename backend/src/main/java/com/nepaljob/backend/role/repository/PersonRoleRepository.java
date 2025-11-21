package com.nepaljob.backend.role.repository;

import com.nepaljob.backend.role.entity.PersonRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PersonRoleRepository extends JpaRepository<PersonRole, Integer> {


}
