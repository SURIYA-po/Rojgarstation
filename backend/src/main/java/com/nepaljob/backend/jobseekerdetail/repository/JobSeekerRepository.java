package com.nepaljob.backend.jobseekerdetail.repository;

import com.nepaljob.backend.jobseekerdetail.model.entity.JobSeeker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobSeekerRepository extends JpaRepository<JobSeeker,Integer> {

    @Query("From JobSeeker j where j.name like :name%")
    List<JobSeeker> findByName(@Param("name") String name);

    @Query("From JobSeeker j where j.entryBy.fullName like :name%")
    List<JobSeeker> findByEntryBy(@Param("name") String name);

    @Query("From JobSeeker j where j.jobType like :jobType%")
    List<JobSeeker> findByJobType(@Param("jobType") String jobType);


}
