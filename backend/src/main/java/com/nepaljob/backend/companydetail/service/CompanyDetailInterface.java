package com.nepaljob.backend.companydetail.service;

import com.nepaljob.backend.companydetail.model.dto.CompanyDetailDto;
import com.nepaljob.backend.companydetail.model.entity.CompanyDetail;

import java.util.List;

public interface CompanyDetailInterface {
    CompanyDetail saveCompanyDetail(CompanyDetailDto dto);
    CompanyDetail edit(CompanyDetailDto dto);

    CompanyDetail getById(int id);

    List<CompanyDetail> getAll();


    List<CompanyDetail> findByName(String name);

    void deleteById(int id);

}
