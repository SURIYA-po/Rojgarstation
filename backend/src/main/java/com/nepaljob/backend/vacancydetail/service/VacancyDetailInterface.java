package com.nepaljob.backend.vacancydetail.service;

import com.nepaljob.backend.vacancydetail.model.dto.VacancyDto;
import com.nepaljob.backend.vacancydetail.model.entity.JobNature;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyDetail;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyStatus;

import java.util.List;

public interface VacancyDetailInterface {
    VacancyDetail saveVacancy(VacancyDto dto);

    VacancyDetail saveVacancyByCompany(VacancyDto dto);
    VacancyDetail getById(int id);

    List<VacancyDetail> getAllByEntryByName(String name, VacancyStatus status);

    List<VacancyDetail> getAllByCompanyName(String companyName, VacancyStatus status);

    List<VacancyDetail> getAllByName(String name, VacancyStatus status);

    List<VacancyDetail> getAllByStatus(VacancyStatus status);
    List<VacancyDetail> getAllByStatusForCompany(VacancyStatus status);


    List<VacancyDetail> getByIdAndStatus(int id, VacancyStatus vacancyStatus);

    boolean updateVacancyStatus(int id, VacancyStatus vacancyStatus);

    List<VacancyDetail> getByJobNature(JobNature jobNature);

    List<VacancyDetail> getByCategoryAndJobNature(int id, JobNature jobNature);

    List<VacancyDetail> getByCategory(int id);

	int gettotalvancacnynoByCategory(int id);



}
