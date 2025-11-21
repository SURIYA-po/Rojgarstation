package com.nepaljob.backend.companydetail.model.entity;

import com.nepaljob.backend.userdetail.model.entity.UserDetail;
import lombok.Getter;
import lombok.Setter;

import javax.persistence.*;

@Entity
@Getter
@Setter
public class CompanyDetail {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String companyName;

    private String companyAddress;

    private String companyEmail;

    @Column(length = 5000)
    private String companyDescription;

    private String phoneNo;

    private String filename;

    @ManyToOne
    @JoinColumn(referencedColumnName = "id")
    private UserDetail userDetail;





}
