package com.nepaljob.backend.category.service;

import com.nepaljob.backend.category.model.dto.VacancyCategoryDto;
import com.nepaljob.backend.category.model.entity.VacancyCategory;

import java.util.List;

public interface VacancyCategoryInterface {

    List<VacancyCategory> getAll();

    VacancyCategory saveCategory(VacancyCategoryDto dto);

    VacancyCategory editCategory(VacancyCategoryDto dto);
}
