package com.nepaljob.backend.category.repository;

import com.nepaljob.backend.category.model.entity.VacancyCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VacancyCategoryRepository extends JpaRepository<VacancyCategory,Integer> {
}
