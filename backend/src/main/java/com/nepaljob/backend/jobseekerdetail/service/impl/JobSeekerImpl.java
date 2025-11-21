package com.nepaljob.backend.jobseekerdetail.service.impl;

import com.nepaljob.backend.jobseekerdetail.dtoconverter.JobSeekerDtoConverter;
import com.nepaljob.backend.jobseekerdetail.model.dto.JobSeekerDto;
import com.nepaljob.backend.jobseekerdetail.model.entity.JobSeeker;
import com.nepaljob.backend.jobseekerdetail.model.entity.JobSeekerStatus;
import com.nepaljob.backend.jobseekerdetail.repository.JobSeekerRepository;
import com.nepaljob.backend.jobseekerdetail.service.Interface.JobSeekerInterface;
import com.nepaljob.backend.security1.model.MyUserDetails;
import com.nepaljob.backend.userdetail.repository.UserDetailRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class JobSeekerImpl implements JobSeekerInterface {

    @Autowired
    JobSeekerRepository repository;

    @Autowired
    UserDetailRepository userDetailRepository;

    @Override
    public JobSeeker saveJobSeeker(JobSeekerDto dto){
        JobSeeker jobSeeker = JobSeekerDtoConverter.convert(dto);
        String username="anjal";
        try {
            username = ((MyUserDetails) SecurityContextHolder.getContext().getAuthentication().getPrincipal()).getUsername();
        }catch (Exception ex){
            System.out.println("Not Logged In");
        }
        jobSeeker.setEntryBy(userDetailRepository.findByUsername(username));
        jobSeeker.setStatus(JobSeekerStatus.seeking);
        return repository.save(jobSeeker);
    }

    @Override
    public List<JobSeeker> findById(int id){
        List<JobSeeker> jobSeekers = new ArrayList<>();
        jobSeekers.add(repository.findById(id).orElse(null));
        return jobSeekers;
    }

    @Override
    public List<JobSeeker> findAll(){
        return repository.findAll();
    }

    @Override
    public List<JobSeeker> getByName(String name){
        return repository.findByName(name);
    }


    @Override
    public List<JobSeeker> getByJobType(String name){
        return repository.findByJobType(name);
    }

    @Override
    public List<JobSeeker> getByEntryBy(String name){
        return repository.findByEntryBy(name);
    }

    @Override
    public void deleteById(int id){
        repository.deleteById(id);
    }






}
