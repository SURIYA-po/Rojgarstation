package com.nepaljob.backend.jobapplication.repository;

import com.nepaljob.backend.jobapplication.model.entity.JobApplication;
import com.nepaljob.backend.jobapplication.model.entity.JobApplicationStatus;
import com.nepaljob.backend.jobseekerdetail.model.entity.JobSeeker;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyDetail;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication,Integer> {

    List<JobApplication> findByVacancyDetail(VacancyDetail vacancyDetail);

    @Query("From JobApplication j where j.vacancyDetail=:vacancyDetail and j.status in :status")
    List<JobApplication> findByVacancyDetail(@Param("vacancyDetail") VacancyDetail vacancyDetail,@Param("status") List<JobApplicationStatus> statuses);
    @Query("From JobApplication j where j.vacancyDetail=:vacancyDetail and j.jobSeeker = :jobSeeker")
    List<JobApplication> findByVacancyAndJobSeeker(@Param("vacancyDetail") VacancyDetail vacancyDetail,@Param("jobSeeker") JobSeeker jobSeeker);


    List<JobApplication> findByJobSeeker(JobSeeker jobSeeker);
    
    List<JobApplication> findByStatus(JobApplicationStatus status);

	List<JobApplication> findByIdAndStatus(int id, JobApplicationStatus status);

	 @Query("SELECT ja FROM JobApplication ja JOIN ja.jobSeeker js WHERE js.name = :name AND ja.status = :status")
	    List<JobApplication> findByNameAndStatus(@Param("name") String name, @Param("status") JobApplicationStatus status);


}
