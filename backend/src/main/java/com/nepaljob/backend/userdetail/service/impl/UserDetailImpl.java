package com.nepaljob.backend.userdetail.service.impl;

import com.nepaljob.backend.utils.tools.DtoConvert;
import com.nepaljob.backend.utils.tools.exception.SendErrorMessageCustom;
import com.nepaljob.backend.role.entity.PersonRole;
import com.nepaljob.backend.role.repository.PersonRoleRepository;
import com.nepaljob.backend.security1.model.MyUserDetails;
import com.nepaljob.backend.security1.securityutils.UserStatus;
import com.nepaljob.backend.userdetail.model.dto.UserDetailDto;
import com.nepaljob.backend.userdetail.model.entity.UserDetail;
import com.nepaljob.backend.userdetail.repository.UserDetailRepository;
import com.nepaljob.backend.userdetail.service.UserDetailInterface;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.Date;
import java.util.List;

@Service
public class UserDetailImpl implements UserDetailInterface {

    @Autowired
    UserDetailRepository repository;

    @Autowired
    PersonRoleRepository personRoleRepository;

    @Override
    public UserDetail saveUser(UserDetailDto dto){
        try {
            String bcryptPassword = BCrypt.hashpw(dto.getPassword(), BCrypt.gensalt());
            UserDetail userDetail = DtoConvert.convert(dto);
            userDetail.setPassword(bcryptPassword);
            userDetail.setUserStatus(UserStatus.unapproved);
            userDetail.setPersonRole(personRoleRepository.findById(1).orElse(null));
            userDetail.setRegisterDate(new Date());
            return repository.save(userDetail);
        }catch (DataIntegrityViolationException ex){
            throw new SendErrorMessageCustom("Username already exists.");
        }
    }

    @Override
    public UserDetail editUser(UserDetailDto dto){
        System.out.println("User Id"+dto.getId());
        UserDetail userDetail = repository.findById(dto.getId()).orElse(null);
        if (userDetail!=null){
            System.out.println("Got User Detail");
            String bcryptPassword = BCrypt.hashpw(dto.getPassword(), BCrypt.gensalt());
            userDetail.setFilename(dto.getFilename());
            userDetail.setEmail(dto.getEmail());
            userDetail.setFullName(dto.getFullName());
            userDetail.setPhoneNo(dto.getPhoneNo());
            userDetail.setSpecialization(dto.getSpecialization());
            userDetail.setUsername(dto.getUsername());
            userDetail.setPassword(bcryptPassword);
            repository.save(userDetail);
            return userDetail;
        }
        throw new SendErrorMessageCustom("Cannot Edit User");
    }

    @Override
    public UserDetail changeStatus(int id, UserStatus status){
        UserDetail userDetail = repository.findById(id).orElse(null);
        userDetail.setUserStatus(status);
        return repository.save(userDetail);
    }

    @Override
    public UserDetail changePassword(UserDetailDto dto){
        UserDetail userDetail = repository.findById(dto.getId()).orElse(null);
        String bcryptPassword = BCrypt.hashpw(dto.getPassword(), BCrypt.gensalt());
        userDetail.setPassword(bcryptPassword);
        return repository.save(userDetail);
    }

    @Override
    public List<UserDetail> getAll(){
        return repository.findAll();
    }

    @Override
    public UserDetail changeRole(int userId, int roleId){
        UserDetail userDetail = repository.findById(userId).orElse(null);
        userDetail.setPersonRole(personRoleRepository.findById(roleId).orElse(null));
        return repository.save(userDetail);
    }

    @Override
    public UserDetail getByLoggedInUser(){
       String userDetail =  ((MyUserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal()).getUsername();
        System.out.println("User Id" +userDetail);
//        return repository.findById(userDetail.getId()).orElse(null);
        return repository.findByUsername(userDetail);
    }

    
    
    @Override
    public UserDetail getUserByName(String name) {
        return repository.findByUsername(name);
    }

    @Override
    public List<UserDetail> getUserByPhoneNumber(String phone) {
        return repository.findByPhoneNo(phone);
    }

	@Override
	public Collection<UserDetail> getUsersByRole(PersonRole role) {
		// TODO Auto-generated method stub
		return repository.findByPersonRole(role);
		
	}
}
