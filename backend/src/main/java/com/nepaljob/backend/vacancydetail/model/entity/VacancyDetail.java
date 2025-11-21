package com.nepaljob.backend.vacancydetail.model.entity;

import com.nepaljob.backend.category.model.entity.VacancyCategory;
import com.nepaljob.backend.companydetail.model.entity.CompanyDetail;
import com.nepaljob.backend.userdetail.model.entity.UserDetail;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import javax.persistence.*;
import java.util.Date;

@Entity
@Getter
@Setter
public class VacancyDetail {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String name;

    private String address;

    private String time;

    private JobNature jobNature;

    private int vacancyNo;

    private double salary;

    private Date dateLine;
    @Column(length = 5000)

    private String jobDescription;
    @Column(length = 5000)

    private String requirements;
    @Column(length = 5000)

    private String qualification;

    private VacancyStatus vacancyStatus;

    @CreationTimestamp
    private Date entryDate;

    private double amountToBePaid;

    private double amountPaid;

    private String image;

    @ManyToOne
    @JoinColumn(referencedColumnName = "id")
    private VacancyCategory vacancyCategory;

    @ManyToOne(cascade = CascadeType.REMOVE)
    @JoinColumn(referencedColumnName = "id")
    private CompanyDetail companyDetail;

    @ManyToOne
    @JoinColumn(referencedColumnName = "id")
    private UserDetail entryBy;


    @PrePersist
    void onSave(){
        this.entryDate = new Date();
    }

}
