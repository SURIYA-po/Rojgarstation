package com.nepaljob.backend.jobapplication.controller;

import com.nepaljob.backend.jobapplication.dtoconverter.JobApplicationDtoConverter;
import com.nepaljob.backend.jobapplication.model.dto.JobApplicationDto;
import com.nepaljob.backend.jobapplication.model.dto.UserJobApplicationDto;
import com.nepaljob.backend.jobapplication.model.entity.JobApplication;
import com.nepaljob.backend.jobapplication.model.entity.JobApplicationStatus;
import com.nepaljob.backend.jobapplication.service.JobApplicationInterface;
import com.nepaljob.backend.utils.tools.ResponseMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/job/application")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class JobApplicationController {
    
    @Autowired
    JobApplicationInterface jobApplicationService;
    
    @GetMapping("/all")
    public ResponseEntity getAllJobApplications() {
        List<JobApplication> applications = jobApplicationService.getAllJobApplications();
        return ResponseMessage.success(applications.stream()
                .map(JobApplicationDtoConverter::convert)
                .collect(Collectors.toList()));
    }
    @GetMapping("/{status}")
    public ResponseEntity getApplicationsByStatus(@PathVariable("status") JobApplicationStatus status) {
        List<JobApplication> applications = jobApplicationService.getApplicationsByStatus(status);
        return ResponseMessage.success(applications.stream()
                .map(JobApplicationDtoConverter::convert)
                .collect(Collectors.toList()));
    }

    @GetMapping("/by-id/{id}/{status}")
    public ResponseEntity getApplicationsByIdAndStatus(
            @PathVariable("id") int id, 
            @PathVariable("status") JobApplicationStatus status) {
        
        // Fetch applications based on id and status
        List<JobApplication> applications = jobApplicationService.getApplicationsByIdAndStatus(id, status);
        
        // Map the results and return a successful response
        return ResponseMessage.success(applications.stream()
                .map(JobApplicationDtoConverter::convert)
                .collect(Collectors.toList()));
    }
    
    @GetMapping("/by-name/{name}/{status}")
    public ResponseEntity<List<JobApplicationDto>> getApplicationsByNameAndStatus(
            @PathVariable String name,
            @PathVariable JobApplicationStatus status) {
        List<JobApplication> applications = jobApplicationService.getApplicationsByNameAndStatus(name, status);
        return ResponseMessage.success(applications.stream()
                .map(JobApplicationDtoConverter::convert)
                .collect(Collectors.toList()));
    }

    @PostMapping
    public ResponseEntity saveJobApplication(@RequestBody JobApplicationDto dto){
        return ResponseMessage.success(JobApplicationDtoConverter.convert(jobApplicationService.saveJobApplication(dto)));
    }

    @PostMapping("/half")
    public ResponseEntity saveJobApplicationUser(@RequestBody UserJobApplicationDto dto){
        return ResponseMessage.success(JobApplicationDtoConverter.convert(jobApplicationService.saveJobApplication(dto)));
    }

    @GetMapping("/{id}/status")
    public ResponseEntity changeStatus(@PathVariable("id") int id, @RequestParam("status") JobApplicationStatus status) {
        JobApplication changedApplication = jobApplicationService.changeStatus(id, status);
        return ResponseMessage.success(JobApplicationDtoConverter.convert(changedApplication));
    }

    @GetMapping("/byVacancy/{vacancyId}")
    public ResponseEntity getByVacancy(@PathVariable("vacancyId") int vacancyId) {
        List<JobApplication> applications = jobApplicationService.getByVacancy(vacancyId);
        return ResponseMessage.success(applications.stream().map(JobApplicationDtoConverter::convert).collect(Collectors.toList()));
    }

    @GetMapping("/byVacancyAndStatus/{vacancyId}")
    public ResponseEntity getByVacancyAndStatus(@PathVariable("vacancyId") int vacancyId) {
        List<JobApplication> applications = jobApplicationService.getByVacancyAndStatus(vacancyId);
        return ResponseMessage.success(applications.stream().map(JobApplicationDtoConverter::convert).collect(Collectors.toList()));
    }

    @GetMapping("/by/jobseeker/{id}")
    public ResponseEntity getByJobSeeker(@PathVariable("id") int jobSeekerId){
        return ResponseMessage.success(jobApplicationService.getByJobSeeker(jobSeekerId).stream().map(JobApplicationDtoConverter::convert).collect(Collectors.toList()));
    }


}
