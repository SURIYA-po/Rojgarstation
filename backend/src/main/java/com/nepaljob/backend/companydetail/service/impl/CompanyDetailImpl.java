package com.nepaljob.backend.companydetail.service.impl;

import com.nepaljob.backend.companydetail.dtoconverter.CompanyDetailDtoConverter;
import com.nepaljob.backend.companydetail.model.dto.CompanyDetailDto;
import com.nepaljob.backend.companydetail.model.entity.CompanyDetail;
import com.nepaljob.backend.companydetail.repository.CompanyDetailRepository;
import com.nepaljob.backend.companydetail.service.CompanyDetailInterface;
import com.nepaljob.backend.role.entity.PersonRole;
import com.nepaljob.backend.security1.securityutils.UserStatus;
import com.nepaljob.backend.userdetail.model.entity.UserDetail;
import com.nepaljob.backend.userdetail.repository.UserDetailRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CompanyDetailImpl implements CompanyDetailInterface {

    @Autowired
    CompanyDetailRepository repo;

    @Autowired
    UserDetailRepository userDetailRepository;

    @Override
    public CompanyDetail saveCompanyDetail(CompanyDetailDto dto){
        PersonRole personRole = new PersonRole();
        personRole.setId(2);
        CompanyDetail companyDetail = CompanyDetailDtoConverter.convert(dto);
        UserDetail userDetail = new UserDetail();
        String bcryptPassword = BCrypt.hashpw(dto.getPassword(), BCrypt.gensalt());
        userDetail.setCompany(true);
        userDetail.setEmail(dto.getCompanyEmail());
        userDetail.setFilename(dto.getUserDetail().getFilename());
        userDetail.setPassword(bcryptPassword);
        userDetail.setPhoneNo(dto.getPhoneNo());
        userDetail.setSpecialization("");
        userDetail.setUserStatus(UserStatus.approved);
        userDetail.setPersonRole(personRole);
        userDetail.setUsername(dto.getCompanyEmail());
        userDetail.setFullName(companyDetail.getCompanyName());
        UserDetail savedUserDetail = userDetailRepository.save(userDetail);
        companyDetail.setUserDetail(savedUserDetail);
        return repo.save(companyDetail);
    }

    @Override
    public CompanyDetail edit(CompanyDetailDto dto){

        CompanyDetail companyDetail = CompanyDetailDtoConverter.convert(dto);
        CompanyDetail oldCompanyDetail = repo.findById(dto.getId()).orElse(null);
        UserDetail userDetail = oldCompanyDetail.getUserDetail();
        String bcryptPassword = BCrypt.hashpw(dto.getPassword(), BCrypt.gensalt());
        userDetail.setCompany(true);
        userDetail.setEmail(dto.getCompanyEmail());
        userDetail.setFilename(dto.getUserDetail().getFilename());
        userDetail.setPassword(bcryptPassword);
        userDetail.setPhoneNo(dto.getPhoneNo());
        userDetail.setSpecialization("");
        userDetail.setUserStatus(UserStatus.approved);

        userDetail.setUsername(dto.getCompanyEmail());
        userDetail.setFullName(companyDetail.getCompanyName());
        UserDetail savedUserDetail = userDetailRepository.save(userDetail);
        companyDetail.setUserDetail(savedUserDetail);
        return repo.save(companyDetail);
    }

    @Override
    public CompanyDetail getById(int id){
        return repo.findById(id).orElse(null);
    }

    @Override
    public List<CompanyDetail> getAll(){
        return repo.findAll();
    }

    @Override
    public List<CompanyDetail> findByName(String name){
        return repo.findByCompanyName(name);
    }

    @Override
    public void deleteById(int id){
        repo.deleteById(id);
    }


}
