package com.nepaljob.backend.category.controller;


import com.nepaljob.backend.category.dtoconverter.VacancyCategoryDtoConverter;
import com.nepaljob.backend.category.model.dto.VacancyCategoryDto;
import com.nepaljob.backend.category.model.entity.VacancyCategory;
import com.nepaljob.backend.category.repository.VacancyCategoryRepository;
import com.nepaljob.backend.category.service.VacancyCategoryInterface;
import com.nepaljob.backend.utils.tools.ResponseMessage;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyStatus;
import com.nepaljob.backend.vacancydetail.repository.VacancyDetailRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

@RestController
@RequestMapping("/vacancy/category")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class VacancyCategoryController {

    @Autowired
    VacancyCategoryInterface service;

    @Autowired
    VacancyDetailRepository vacancyDetailRepository;

    @GetMapping
    public ResponseEntity getAll(){
        return ResponseMessage.success(service.getAll().stream().map((a)->(VacancyCategoryDtoConverter.convert(a,vacancyDetailRepository.findByVacancyCategory(a)))).collect(Collectors.toList()));
    }

    @GetMapping("/active")
    public ResponseEntity getActiveVacancy(){
        return ResponseMessage.success(service.getAll().stream().map((a)->(VacancyCategoryDtoConverter.convert(a,vacancyDetailRepository.findTotalVacancyNoByCategoryAndStatus(a, VacancyStatus.ACTIVE)))));
    }

    @PostMapping
    public ResponseEntity save(@RequestBody VacancyCategoryDto dto){
        VacancyCategory vacancyCategory = service.saveCategory(dto);
        return ResponseMessage.success(VacancyCategoryDtoConverter.convert(vacancyCategory,vacancyDetailRepository.findByVacancyCategory(vacancyCategory)));
    }

    @PutMapping
    public ResponseEntity edit(@RequestBody VacancyCategoryDto dto){
        VacancyCategory vacancyCategory = service.editCategory(dto);
        return ResponseMessage.success(VacancyCategoryDtoConverter.convert(vacancyCategory,vacancyDetailRepository.findByVacancyCategory(vacancyCategory)));
    }



}
