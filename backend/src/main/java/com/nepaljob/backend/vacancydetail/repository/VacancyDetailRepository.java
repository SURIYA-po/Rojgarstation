package com.nepaljob.backend.vacancydetail.repository;

import com.nepaljob.backend.category.model.entity.VacancyCategory;
import com.nepaljob.backend.companydetail.model.entity.CompanyDetail;
import com.nepaljob.backend.vacancydetail.model.entity.JobNature;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyDetail;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VacancyDetailRepository extends JpaRepository<VacancyDetail,Integer> {

    List<VacancyDetail> findByVacancyStatus(VacancyStatus vacancyStatus);

    @Query("From VacancyDetail d where d.vacancyStatus=:status and d.companyDetail=:companyDetail")
    List<VacancyDetail> findByVacancyStatusAndCompany(@Param("status") VacancyStatus vacancyStatus, @Param("companyDetail")CompanyDetail detail);


    @Query("SELECT COUNT(*) FROM VacancyDetail v WHERE v.vacancyCategory=:vacancyCategory")
    int findByVacancyCategory(@Param("vacancyCategory") VacancyCategory vacancyCategory);

    @Query("SELECT COUNT(*) FROM VacancyDetail v WHERE v.vacancyCategory=:vacancyCategory and v.vacancyStatus=:status")
    int findByVacancyCategory(@Param("vacancyCategory") VacancyCategory vacancyCategory, @Param("status") VacancyStatus status);

    @Query("SELECT v FROM VacancyDetail v WHERE v.vacancyCategory=:vacancyCategory and v.vacancyStatus=:status")
    List<VacancyDetail> findByVacancyCategoryAndStatus(@Param("vacancyCategory") VacancyCategory vacancyCategory, @Param("status") VacancyStatus status);
    @Query("SELECT v FROM VacancyDetail v WHERE v.vacancyCategory=:vacancyCategory and v.vacancyStatus=:status and v.jobNature=:jobNature")
    List<VacancyDetail> findByVacancyCategoryAndStatus(@Param("vacancyCategory") VacancyCategory vacancyCategory, @Param("status") VacancyStatus status, @Param("jobNature") JobNature jobNature);

    @Query("From VacancyDetail d where d.id=:id and vacancyStatus=:status")
    VacancyDetail findByIdAndStatus(@Param("id") int id, @Param("status") VacancyStatus status);

    @Query("From VacancyDetail d where d.name like :name% and vacancyStatus=:status")
    List<VacancyDetail> findByName(@Param("name") String name, @Param("status") VacancyStatus status);
    @Query("From VacancyDetail d where d.companyDetail.companyName like :name% and vacancyStatus=:status")
    List<VacancyDetail> findByCompanyName(@Param("name") String name, @Param("status") VacancyStatus status);


    @Query("From VacancyDetail d where d.entryBy.fullName like :name% and vacancyStatus=:status")
    List<VacancyDetail> findByEntryBy(@Param("name") String name, @Param("status") VacancyStatus status);

    @Query("From VacancyDetail d where d.jobNature=:jobNature and vacancyStatus=:status")
    List<VacancyDetail> findByJobNature(@Param("jobNature") JobNature nature, @Param("status") VacancyStatus status);
    
    @Query("SELECT SUM(v.vacancyNo) FROM VacancyDetail v WHERE v.vacancyCategory = :category AND v.vacancyStatus = :status")
    Integer findTotalVacancyNoByCategoryAndStatus(@Param("category") VacancyCategory category, @Param("status") VacancyStatus status);





}
