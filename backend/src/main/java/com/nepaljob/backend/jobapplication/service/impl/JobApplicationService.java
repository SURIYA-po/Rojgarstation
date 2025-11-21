package com.nepaljob.backend.jobapplication.service.impl;

import com.nepaljob.backend.jobapplication.dtoconverter.JobApplicationDtoConverter;
import com.nepaljob.backend.jobapplication.model.dto.JobApplicationDto;
import com.nepaljob.backend.jobapplication.model.dto.UserJobApplicationDto;
import com.nepaljob.backend.jobapplication.model.entity.JobApplication;
import com.nepaljob.backend.jobapplication.model.entity.JobApplicationStatus;
import com.nepaljob.backend.jobapplication.repository.JobApplicationRepository;
import com.nepaljob.backend.jobapplication.service.JobApplicationInterface;
import com.nepaljob.backend.jobseekerdetail.model.entity.JobSeeker;
import com.nepaljob.backend.jobseekerdetail.repository.JobSeekerRepository;
import com.nepaljob.backend.utils.tools.exception.SendErrorMessageCustom;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyDetail;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyStatus;
import com.nepaljob.backend.vacancydetail.repository.VacancyDetailRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;

@Service
public class JobApplicationService implements JobApplicationInterface {

    @Autowired
    JobApplicationRepository repository;

    @Autowired
    JobSeekerRepository jobSeekerRepository;

    @Autowired
    VacancyDetailRepository vacancyDetailRepository;


    @Override
    public JobApplication saveJobApplication(JobApplicationDto dto){
        JobSeeker jobSeeker = jobSeekerRepository.findById(dto.getJobSeekerId()).orElse(null);
        VacancyDetail vacancyDetail = vacancyDetailRepository.findById(dto.getVacancyId()).orElseThrow(()->{throw new SendErrorMessageCustom("Vacancy Not choosen");});
        if (!repository.findByVacancyAndJobSeeker(vacancyDetail,jobSeeker).isEmpty()){
            throw new SendErrorMessageCustom("Already Applied For This Job");
        }
        JobApplication application = JobApplicationDtoConverter.convert(dto);
        application.setStatus(JobApplicationStatus.PENDING);
        application.setJobSeeker(jobSeeker);
        application.setVacancyDetail(vacancyDetail);

        if (dto.getCv()==null && jobSeeker!=null){
            application.setCv(jobSeeker.getCvFile());
        }
        if (dto.getJobDescription()!=null && jobSeeker!=null){
            application.setJobDescription(jobSeeker.getJobDescription());
        }
        return repository.save(application);
    }

    @Override
    public JobApplication saveJobApplication(UserJobApplicationDto dto){
        JobSeeker jobSeeker = new JobSeeker();
        jobSeeker.setJobDescription(dto.getJobDescription());
        jobSeeker.setAddress(dto.getAddress());
        jobSeeker.setPhoneNo(dto.getPhoneNo());
        jobSeeker.setCvFile(dto.getCv());
        jobSeeker.setEmail(dto.getEmail());
        jobSeeker.setName(dto.getName());
        JobSeeker savedJobSeeker = jobSeekerRepository.save(jobSeeker);
        VacancyDetail vacancyDetail = vacancyDetailRepository.findById(dto.getVacancyId()).orElseThrow(()->{throw new SendErrorMessageCustom("Vacancy Not choosen");});
        JobApplication application = new JobApplication();
        application.setStatus(JobApplicationStatus.PENDING);
        application.setCv(dto.getCv());
        application.setJobDescription(dto.getJobDescription());
        application.setVacancyDetail(vacancyDetail);
        application.setJobSeeker(savedJobSeeker);
        return repository.save(application);
    }


    @Override
    public JobApplication changeStatus(int id, JobApplicationStatus status){
        JobApplication application = repository.findById(id).orElse(null);
        application.setStatus(status);
        return repository.save(application);
    }

    @Override
    public List<JobApplication> getByVacancy(int vacancyId){
        VacancyDetail vacancyDetail = new VacancyDetail();
        vacancyDetail.setId(vacancyId);
        return repository.findByVacancyDetail(vacancyDetail);
    }
    @Override
    public List<JobApplication> getByJobSeeker(int jobSeekerId){
        JobSeeker jobseker = new JobSeeker();
        jobseker.setId(jobSeekerId);
        return repository.findByJobSeeker(jobseker);
    }


    @Override
    public List<JobApplication> getByVacancyAndStatus(int vacancyId){
        VacancyDetail vacancyDetail = new VacancyDetail();
        vacancyDetail.setId(vacancyId);
        JobApplicationStatus [] vacancyStat= {JobApplicationStatus.ACCEPTED,JobApplicationStatus.APPLIED,JobApplicationStatus.ACCEPTED};
        List<JobApplicationStatus> vacancyStatuses = Arrays.asList(vacancyStat);
        return repository.findByVacancyDetail(vacancyDetail, vacancyStatuses);
    }
    

    @Override
    public List<JobApplication> getAllJobApplications() {
        return repository.findAll(); 
    }
    
    @Override
    public List<JobApplication> getApplicationsByStatus(JobApplicationStatus status) {
        return repository.findByStatus(status);
    }

    @Override
    public List<JobApplication> getApplicationsByIdAndStatus(int id, JobApplicationStatus status) {
        // Use your repository to filter applications based on id and status
        return repository.findByIdAndStatus(id, status);
    }

    
    public List<JobApplication> getApplicationsByNameAndStatus(String name, JobApplicationStatus status) {
        return repository.findByNameAndStatus(name, status);
    }
}
