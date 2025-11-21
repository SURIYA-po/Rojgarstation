package com.nepaljob.backend.jobapplication.dtoconverter;


import com.nepaljob.backend.jobapplication.model.dto.JobApplicationDto;
import com.nepaljob.backend.jobapplication.model.entity.JobApplication;
import com.nepaljob.backend.jobseekerdetail.dtoconverter.JobSeekerDtoConverter;
import com.nepaljob.backend.vacancydetail.dtoconverter.VacancyDetailDtoConverter;

public class JobApplicationDtoConverter {
    // Convert JobApplicationDto to JobApplication entity
    public static JobApplication convert(JobApplicationDto dto) {
        JobApplication entity = new JobApplication();
        entity.setId(dto.getId());
        if (dto.getVacancyDetail()!=null)
            entity.setVacancyDetail(VacancyDetailDtoConverter.convert(dto.getVacancyDetail()));
        if (dto.getJobSeeker()!=null)
            entity.setJobSeeker(JobSeekerDtoConverter.convert(dto.getJobSeeker()));
        entity.setCv(dto.getCv());
        entity.setJobDescription(dto.getJobDescription());
        entity.setStatus(dto.getStatus());
        return entity;
    }

    // Convert JobApplication entity to JobApplicationDto
    public static JobApplicationDto convert(JobApplication entity) {
        JobApplicationDto dto = new JobApplicationDto();
        dto.setId(entity.getId());
        dto.setVacancyDetail(VacancyDetailDtoConverter.convert(entity.getVacancyDetail()));
        dto.setJobSeeker(JobSeekerDtoConverter.convert(entity.getJobSeeker()));
        dto.setCv(entity.getCv());
        dto.setJobDescription(entity.getJobDescription());
        dto.setStatus(entity.getStatus());
        return dto;
    }
}
