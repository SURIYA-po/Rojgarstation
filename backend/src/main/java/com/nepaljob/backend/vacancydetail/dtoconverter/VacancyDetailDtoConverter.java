package com.nepaljob.backend.vacancydetail.dtoconverter;

import com.nepaljob.backend.category.dtoconverter.VacancyCategoryDtoConverter;
import com.nepaljob.backend.category.model.entity.VacancyCategory;
import com.nepaljob.backend.companydetail.dtoconverter.CompanyDetailDtoConverter;
import com.nepaljob.backend.companydetail.model.entity.CompanyDetail;
import com.nepaljob.backend.utils.tools.DtoConvert;
import com.nepaljob.backend.vacancydetail.model.dto.VacancyDto;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyDetail;

public class VacancyDetailDtoConverter {

    public static VacancyDto convert(VacancyDetail vacancyDetail) {
        VacancyDto vacancyDto = new VacancyDto();
        vacancyDto.setId(vacancyDetail.getId());
        vacancyDto.setName(vacancyDetail.getName());
        vacancyDto.setAddress(vacancyDetail.getAddress());
        vacancyDto.setTime(vacancyDetail.getTime());
        vacancyDto.setJobNature(vacancyDetail.getJobNature());
        vacancyDto.setVacancyNo(vacancyDetail.getVacancyNo());
        vacancyDto.setSalary(vacancyDetail.getSalary());
        vacancyDto.setDateLine(vacancyDetail.getDateLine());
        vacancyDto.setJobDescription(vacancyDetail.getJobDescription());
        vacancyDto.setRequirements(vacancyDetail.getRequirements());
        vacancyDto.setQualification(vacancyDetail.getQualification());
        vacancyDto.setVacancyStatus(vacancyDetail.getVacancyStatus());
        vacancyDto.setEntryDate(vacancyDetail.getEntryDate());
        vacancyDto.setAmountToBePaid(vacancyDetail.getAmountToBePaid());
        vacancyDto.setAmountPaid(vacancyDetail.getAmountPaid());
        vacancyDto.setImage(vacancyDetail.getImage());
        if (vacancyDetail.getVacancyCategory()!=null)
            vacancyDto.setVacancyCategory(VacancyCategoryDtoConverter.convert(vacancyDetail.getVacancyCategory(),0));
        if (vacancyDetail.getCompanyDetail()!=null)
            vacancyDto.setCompanyDetail(CompanyDetailDtoConverter.convert(vacancyDetail.getCompanyDetail()));
        if (vacancyDetail.getCompanyDetail()!=null)
            vacancyDto.setEntryBy(DtoConvert.convert(vacancyDetail.getEntryBy()));

        return vacancyDto;
    }

    public static VacancyDetail convert(VacancyDto vacancyDto) {
        CompanyDetail companyDetail = new CompanyDetail();
        if (vacancyDto.getCompanyDetail()!=null)
            companyDetail.setId(vacancyDto.getCompanyDetail().getId());
        VacancyCategory vacancyCategory = new VacancyCategory();
        if (vacancyDto.getVacancyCategory()!=null)
            vacancyCategory.setId(vacancyDto.getVacancyCategory().getId());
        VacancyDetail vacancyDetail = new VacancyDetail();
        vacancyDetail.setId(vacancyDto.getId());
        vacancyDetail.setName(vacancyDto.getName());
        vacancyDetail.setAddress(vacancyDto.getAddress());
        vacancyDetail.setTime(vacancyDto.getTime());
        vacancyDetail.setJobNature(vacancyDto.getJobNature());
        vacancyDetail.setVacancyNo(vacancyDto.getVacancyNo());
        vacancyDetail.setSalary(vacancyDto.getSalary());
        vacancyDetail.setDateLine(vacancyDto.getDateLine());
        vacancyDetail.setJobDescription(vacancyDto.getJobDescription());
        vacancyDetail.setRequirements(vacancyDto.getRequirements());
        vacancyDetail.setQualification(vacancyDto.getQualification());
        vacancyDetail.setVacancyStatus(vacancyDto.getVacancyStatus());
        vacancyDetail.setEntryDate(vacancyDto.getEntryDate());
        vacancyDetail.setAmountToBePaid(vacancyDto.getAmountToBePaid());
        vacancyDetail.setVacancyCategory(vacancyCategory);
        vacancyDetail.setCompanyDetail(companyDetail);
        vacancyDetail.setImage(vacancyDto.getImage());
        return vacancyDetail;
    }
}
