package com.nepaljob.backend.jobapplication.model.entity;

import com.nepaljob.backend.jobseekerdetail.model.entity.JobSeeker;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyDetail;
import lombok.Getter;
import lombok.Setter;

import javax.persistence.*;

@Entity
@Getter
@Setter
public class JobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(referencedColumnName = "id")
    private VacancyDetail vacancyDetail;

    @ManyToOne
    @JoinColumn(referencedColumnName = "id")
    private JobSeeker jobSeeker;

    private String cv;

    @Column(length = 5000)
    private String jobDescription;

    @Enumerated(EnumType.STRING)
    private JobApplicationStatus status;

}
