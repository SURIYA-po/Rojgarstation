package com.nepaljob.backend.companydetail.dtoconverter;

import com.nepaljob.backend.companydetail.model.dto.CompanyDetailDto;
import com.nepaljob.backend.companydetail.model.entity.CompanyDetail;
import com.nepaljob.backend.utils.tools.DtoConvert;

public class CompanyDetailDtoConverter {


    public static CompanyDetailDto convert(CompanyDetail companyDetail) {
        CompanyDetailDto companyDetailDto = new CompanyDetailDto();
        companyDetailDto.setId(companyDetail.getId());
        companyDetailDto.setCompanyName(companyDetail.getCompanyName());
        companyDetailDto.setCompanyAddress(companyDetail.getCompanyAddress());
        companyDetailDto.setCompanyEmail(companyDetail.getCompanyEmail());
        companyDetailDto.setCompanyDescription(companyDetail.getCompanyDescription());
        companyDetailDto.setPhoneNo(companyDetail.getPhoneNo());
        companyDetailDto.setFilename(companyDetail.getFilename());
        companyDetailDto.setUserDetail(DtoConvert.convert(companyDetail.getUserDetail()));
        return companyDetailDto;
    }

    public static CompanyDetail convert(CompanyDetailDto companyDetailDto) {
        CompanyDetail companyDetail = new CompanyDetail();
        companyDetail.setId(companyDetailDto.getId());
        companyDetail.setCompanyName(companyDetailDto.getCompanyName());
        companyDetail.setCompanyAddress(companyDetailDto.getCompanyAddress());
        companyDetail.setCompanyEmail(companyDetailDto.getCompanyEmail());
        companyDetail.setCompanyDescription(companyDetailDto.getCompanyDescription());
        companyDetail.setPhoneNo(companyDetailDto.getPhoneNo());
        companyDetail.setFilename(companyDetailDto.getFilename());
//        companyDetail.setUserDetail(DtoConvert.convert(companyDetailDto.getUserDetail()));
        return companyDetail;
    }

}
