package com.nepaljob.backend.companydetail.repository;

import com.nepaljob.backend.companydetail.model.entity.CompanyDetail;
import com.nepaljob.backend.userdetail.model.entity.UserDetail;
import com.nepaljob.backend.userdetail.repository.UserDetailRepository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CompanyDetailRepository extends JpaRepository<CompanyDetail,Integer> {

    @Query("From CompanyDetail c where c.companyName like :company%")
    List<CompanyDetail> findByCompanyName(@Param("company") String company);

    List<CompanyDetail> findByUserDetail(UserDetail userDetail);
}
