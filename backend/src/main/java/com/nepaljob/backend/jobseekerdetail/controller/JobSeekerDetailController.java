package com.nepaljob.backend.jobseekerdetail.controller;

import com.nepaljob.backend.jobseekerdetail.dtoconverter.JobSeekerDtoConverter;
import com.nepaljob.backend.jobseekerdetail.model.dto.JobSeekerDto;

import com.nepaljob.backend.jobseekerdetail.service.Interface.JobSeekerInterface;
import com.nepaljob.backend.utils.tools.Constants;
import com.nepaljob.backend.utils.tools.ResponseMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

@RestController
@RequestMapping("/job/seeker")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class JobSeekerDetailController {

    @Autowired
    JobSeekerInterface service;

    @PostMapping
//    @PreAuthorize("hasAnyRole('" + Constants.ROLE_ADMIN + "')")
    public ResponseEntity saveJobSeeker(@RequestBody JobSeekerDto dto){
        return ResponseMessage.success(JobSeekerDtoConverter.convert(service.saveJobSeeker(dto)));
    }

    @GetMapping
    public ResponseEntity getAll(){
        return ResponseMessage.success(service.findAll().stream().map(JobSeekerDtoConverter::convert).collect(Collectors.toList()));
    }

    @GetMapping("/id")
    public ResponseEntity findById(@RequestParam("id") int id){
        return ResponseMessage.success(service.findById(id).stream().map(JobSeekerDtoConverter::convert).collect(Collectors.toList()));
    }

    @GetMapping("/name")
    public ResponseEntity getByName(@RequestParam("name")String name){
        return ResponseMessage.success(service.getByName(name).stream().map(JobSeekerDtoConverter::convert).collect(Collectors.toList()));
    }


    @GetMapping("/job/type")
    public ResponseEntity getByJobType(@RequestParam("jobType") String jobType){
        return ResponseMessage.success(service.getByJobType(jobType).stream().map(JobSeekerDtoConverter::convert).collect(Collectors.toList()));
    }

    @GetMapping("/entry/by")
    public ResponseEntity getByEntryBy(@RequestParam("name") String name){
        return ResponseMessage.success(service.getByEntryBy(name).stream().map(JobSeekerDtoConverter::convert).collect(Collectors.toList()));
    }

    @GetMapping("/delete")
    public ResponseEntity deleteById(@RequestParam("id") int id){
        service.deleteById(id);
        return ResponseMessage.success();
    }

}