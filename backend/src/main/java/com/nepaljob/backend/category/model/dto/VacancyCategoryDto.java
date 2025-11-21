package com.nepaljob.backend.category.model.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class VacancyCategoryDto {
    private int id;

    private String name;

    private String icon;

    private int totalVacancy;
}
