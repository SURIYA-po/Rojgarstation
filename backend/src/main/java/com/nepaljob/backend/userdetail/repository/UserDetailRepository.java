package com.nepaljob.backend.userdetail.repository;

import com.nepaljob.backend.role.entity.PersonRole;
import com.nepaljob.backend.userdetail.model.entity.UserDetail;

import java.util.Collection;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserDetailRepository extends JpaRepository<UserDetail,Integer> {

    UserDetail findByUsername(String username);
    
//    List<UserDetail> findByUsername(String fullname);
    List<UserDetail> findByPhoneNo(String phoneNo);

	Collection<UserDetail> findByPersonRole(PersonRole role);
    
    
}
