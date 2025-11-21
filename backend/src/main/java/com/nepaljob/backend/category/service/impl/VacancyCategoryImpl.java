package com.nepaljob.backend.category.service.impl;

import com.nepaljob.backend.category.model.dto.VacancyCategoryDto;
import com.nepaljob.backend.category.model.entity.VacancyCategory;
import com.nepaljob.backend.category.repository.VacancyCategoryRepository;
import com.nepaljob.backend.category.service.VacancyCategoryInterface;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import java.util.List;

@Service
public class VacancyCategoryImpl implements VacancyCategoryInterface {


    @Autowired
    VacancyCategoryRepository repository;


    @Override
    public List<VacancyCategory> getAll(){
        return repository.findAll();
    }

    @Override
    public VacancyCategory saveCategory(VacancyCategoryDto dto){
        VacancyCategory category = new VacancyCategory();
        category.setIcon(dto.getIcon());
        category.setName(dto.getName());
        return repository.save(category);
    }

    @Override
    public VacancyCategory editCategory(VacancyCategoryDto dto){
        VacancyCategory vacancyCategory = new VacancyCategory();
        vacancyCategory.setId(dto.getId());
        vacancyCategory.setName(dto.getName());
        vacancyCategory.setIcon(dto.getIcon());
        return repository.save(vacancyCategory);
    }
}
