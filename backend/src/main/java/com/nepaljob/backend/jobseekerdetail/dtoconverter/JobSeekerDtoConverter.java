package com.nepaljob.backend.jobseekerdetail.dtoconverter;

import com.nepaljob.backend.jobseekerdetail.model.dto.JobSeekerDto;
import com.nepaljob.backend.jobseekerdetail.model.entity.JobSeeker;
import com.nepaljob.backend.utils.tools.DtoConvert;

public class JobSeekerDtoConverter {

    public static JobSeeker convert(JobSeekerDto dto) {
        JobSeeker jobSeeker = new JobSeeker();
        jobSeeker.setId(dto.getId());
        jobSeeker.setName(dto.getName());
        jobSeeker.setAddress(dto.getAddress());
        jobSeeker.setPhoneNo(dto.getPhoneNo());
        jobSeeker.setEmail(dto.getEmail());
        jobSeeker.setJobDescription(dto.getJobDescription());
        jobSeeker.setCitizenship(dto.getCitizenship());
        jobSeeker.setAgreementFile(dto.getAgreementFile());
        jobSeeker.setCvFile(dto.getCvFile());
        jobSeeker.setJobType(dto.getJobType());
        
        return jobSeeker;
    }

    public static JobSeekerDto convert(JobSeeker jobSeeker) {
        JobSeekerDto dto = new JobSeekerDto();
        dto.setId(jobSeeker.getId());
        dto.setName(jobSeeker.getName());
        dto.setAddress(jobSeeker.getAddress());
        dto.setPhoneNo(jobSeeker.getPhoneNo());
        dto.setEmail(jobSeeker.getEmail());
        dto.setJobDescription(jobSeeker.getJobDescription());
        dto.setEntryDate(jobSeeker.getEntryDate());
        dto.setEntryBy(DtoConvert.convert(jobSeeker.getEntryBy()));
        dto.setCitizenship(jobSeeker.getCitizenship());
        dto.setAgreementFile(jobSeeker.getAgreementFile());
        dto.setCvFile(jobSeeker.getCvFile());
        dto.setJobType(jobSeeker.getJobType());
        
        return dto;
    }

}
