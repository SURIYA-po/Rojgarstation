package com.nepaljob.backend.vacancydetail.service.impl;

import com.nepaljob.backend.category.model.entity.VacancyCategory;
import com.nepaljob.backend.category.repository.VacancyCategoryRepository;
import com.nepaljob.backend.companydetail.repository.CompanyDetailRepository;
import com.nepaljob.backend.security1.model.MyUserDetails;
import com.nepaljob.backend.userdetail.model.dto.UserDetailDto;
import com.nepaljob.backend.userdetail.model.entity.UserDetail;
import com.nepaljob.backend.userdetail.repository.UserDetailRepository;
import com.nepaljob.backend.utils.tools.exception.SendErrorMessageCustom;
import com.nepaljob.backend.vacancydetail.dtoconverter.VacancyDetailDtoConverter;
import com.nepaljob.backend.vacancydetail.model.dto.VacancyDto;
import com.nepaljob.backend.vacancydetail.model.entity.JobNature;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyDetail;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyStatus;
import com.nepaljob.backend.vacancydetail.repository.VacancyDetailRepository;
import com.nepaljob.backend.vacancydetail.service.VacancyDetailInterface;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class VacancyDetailImpl implements VacancyDetailInterface {

    @Autowired
    VacancyDetailRepository repository;

    @Autowired
    VacancyCategoryRepository vacancyCategoryRepository;

    @Autowired
    CompanyDetailRepository companyDetailRepository;

    @Autowired
    UserDetailRepository userDetailRepository;

    @Override
    public VacancyDetail saveVacancy(VacancyDto dto){
        UserDetailDto userDetailDto = ((MyUserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal()).getSecUser();
        VacancyDetail vacancyDetail = VacancyDetailDtoConverter.convert(dto);
        vacancyDetail.setVacancyCategory(vacancyCategoryRepository.findById(vacancyDetail.getVacancyCategory().getId()).orElse(null));
        vacancyDetail.setCompanyDetail(companyDetailRepository.findById(vacancyDetail.getCompanyDetail().getId()).orElse(null));
        vacancyDetail.setVacancyStatus(VacancyStatus.INACTIVE);
        vacancyDetail.setEntryBy(userDetailRepository.findByUsername(userDetailDto.getUsername()));
        return repository.save(vacancyDetail);
    }


    @Override
    public VacancyDetail saveVacancyByCompany(VacancyDto dto){
        String username = ((MyUserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal()).getUsername();

        UserDetail userDetail = userDetailRepository.findByUsername(username);
        VacancyDetail vacancyDetail = VacancyDetailDtoConverter.convert(dto);
        vacancyDetail.setVacancyCategory(vacancyCategoryRepository.findById(vacancyDetail.getVacancyCategory().getId()).orElse(null));
        try {
            vacancyDetail.setCompanyDetail(companyDetailRepository.findByUserDetail(userDetail).get(0));

        }catch (IndexOutOfBoundsException ex){
            throw new SendErrorMessageCustom("Cannot Post From This company");
        }
        vacancyDetail.setVacancyStatus(VacancyStatus.INACTIVE);
        vacancyDetail.setEntryBy(userDetail);
        return repository.save(vacancyDetail);
    }

    @Override
    public VacancyDetail getById(int id){
        return repository.findById(id).orElse(null);
    }




    @Override
    public List<VacancyDetail> getByIdAndStatus(int id, VacancyStatus vacancyStatus){
        List<VacancyDetail> vacancyDetails = new ArrayList<>();
        vacancyDetails.add(repository.findByIdAndStatus(id,vacancyStatus));
        return vacancyDetails;
    }

    @Override
    public List<VacancyDetail> getAllByStatus(VacancyStatus status){
        return repository.findByVacancyStatus(status);
    }

    public List<VacancyDetail> getAllByStatusForCompany(VacancyStatus status){
        UserDetailDto userDetailDto = ((MyUserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal()).getSecUser();
        UserDetail userDetail = userDetailRepository.findByUsername(userDetailDto.getUsername());
        return repository.findByVacancyStatusAndCompany(status,companyDetailRepository.findByUserDetail(userDetail).get(0));
    }


    @Override
    public List<VacancyDetail> getAllByName(String name, VacancyStatus status){
        return repository.findByName(name,status);
    }

    @Override
    public List<VacancyDetail> getAllByCompanyName(String companyName, VacancyStatus status){
        return repository.findByCompanyName(companyName,status);
    }

    @Override
    public List<VacancyDetail> getAllByEntryByName(String name, VacancyStatus status) {
        return repository.findByEntryBy(name, status);
    }


    @Override
    public List<VacancyDetail> getByCategory(int id){
        VacancyCategory category = new VacancyCategory();
        category.setId(id);

        return repository.findByVacancyCategoryAndStatus(category,VacancyStatus.ACTIVE);
    }

    @Override
    public List<VacancyDetail> getByCategoryAndJobNature(int id, JobNature jobNature){
        VacancyCategory category = new VacancyCategory();
        category.setId(id);
        return repository.findByVacancyCategoryAndStatus(category,VacancyStatus.ACTIVE,jobNature);

    }
 
    
    @Override
    public boolean updateVacancyStatus(int id, VacancyStatus status) {
        Optional<VacancyDetail> optionalVacancy =repository.findById(id);
        if (optionalVacancy.isPresent()) {
            VacancyDetail vacancy = optionalVacancy.get();
            vacancy.setVacancyStatus(status);
         repository.save(vacancy);
        }
           return true;
        }

    

    public List<VacancyDetail> getByJobNature(JobNature jobNature){
        return repository.findByJobNature(jobNature,VacancyStatus.ACTIVE);
    }
    
    @Override
    public int  gettotalvancacnynoByCategory(int id){
        VacancyCategory category = new VacancyCategory();
        category.setId(id);

        return repository.findTotalVacancyNoByCategoryAndStatus(category,VacancyStatus.ACTIVE);
    }
}
