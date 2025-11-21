package com.nepaljob.backend.jobseekerdetail.model.entity;


import com.nepaljob.backend.userdetail.model.entity.UserDetail;
import lombok.Getter;
import lombok.Setter;
import javax.persistence.*;
import java.util.Date;

@Entity
@Getter
@Setter
public class JobSeeker {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;

    private String address;

    private String phoneNo;

    private String email;

    @Column(length = 5000)
    private String jobDescription;

    private String entryDate;

    @ManyToOne
    @JoinColumn(referencedColumnName = "id")
    private UserDetail entryBy;

    private String citizenship;

    private String agreementFile;

    private String cvFile;

    private String jobType;

    @Enumerated
    private JobSeekerStatus status;

    @PrePersist
    void onSave(){
        this.entryDate = new Date().toString();
    }

}
