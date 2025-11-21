package com.nepaljob.backend.category.dtoconverter;

import com.nepaljob.backend.category.model.dto.VacancyCategoryDto;
import com.nepaljob.backend.category.model.entity.VacancyCategory;

public class VacancyCategoryDtoConverter {

    public static VacancyCategory convert(VacancyCategoryDto dto){
        VacancyCategory entity = new VacancyCategory();
        entity.setId(dto.getId());
        entity.setName(dto.getName());
        entity.setIcon(dto.getIcon());
        return entity;

    }
    public static VacancyCategoryDto convert(VacancyCategory dto, int vacancy){
        VacancyCategoryDto entity = new VacancyCategoryDto();
        entity.setId(dto.getId());
        entity.setName(dto.getName());
        entity.setIcon(dto.getIcon());
        entity.setTotalVacancy(vacancy);
        return entity;

    }
}
