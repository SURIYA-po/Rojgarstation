package com.nepaljob.backend.vacancydetail.controller;


import com.nepaljob.backend.utils.tools.ResponseMessage;
import com.nepaljob.backend.vacancydetail.dtoconverter.VacancyDetailDtoConverter;
import com.nepaljob.backend.vacancydetail.model.dto.VacancyDto;
import com.nepaljob.backend.vacancydetail.model.entity.JobNature;
import com.nepaljob.backend.vacancydetail.model.entity.VacancyStatus;
import com.nepaljob.backend.vacancydetail.service.VacancyDetailInterface;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/vacancy")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class VacancyDetailController {


    @Autowired
    VacancyDetailInterface service;

    @PostMapping
    public ResponseEntity saveVacancyDetail(@RequestBody VacancyDto dto){
        return ResponseMessage.success(VacancyDetailDtoConverter.convert(service.saveVacancy(dto)));
    }

    @PostMapping("/by/company")
    public ResponseEntity saveVacancyByCompanyDetail(@RequestBody VacancyDto dto){
        return ResponseMessage.success(VacancyDetailDtoConverter.convert(service.saveVacancyByCompany(dto)));
    }

    @GetMapping
    public ResponseEntity getById(@RequestParam("id") int id){
        return ResponseMessage.success(VacancyDetailDtoConverter.convert(service.getById(id)));
    }

    @GetMapping("/by/id")
    public ResponseEntity searchById(@RequestParam("id") int id, @RequestParam("status")VacancyStatus status){
        return ResponseMessage.success(service.getByIdAndStatus(id,status).stream().map(VacancyDetailDtoConverter::convert).collect(Collectors.toList()));
    }

    @GetMapping("/all/by/status")
    public ResponseEntity getAllByStatus(@RequestParam("status") VacancyStatus status){
        return ResponseMessage.success(service.getAllByStatus(status).stream().map(VacancyDetailDtoConverter::convert).collect(Collectors.toList()));
    }
    @GetMapping("/all/by/company/status")
    public ResponseEntity getAllByCompanyStatus(@RequestParam("status") VacancyStatus status){
        return ResponseMessage.success(service.getAllByStatusForCompany(status).stream().map(VacancyDetailDtoConverter::convert).collect(Collectors.toList()));
    }
    @GetMapping("/all/by/name")
    public ResponseEntity getAllByName(@RequestParam("name") String name, @RequestParam("status") VacancyStatus status){
        return ResponseMessage.success(service.getAllByName(name,status).stream().map(VacancyDetailDtoConverter::convert).collect(Collectors.toList()));
    }
    @GetMapping("/all/by/company/name")
    public ResponseEntity getAllBySCompanyName(@RequestParam("name") String name, @RequestParam("status") VacancyStatus status){
        return ResponseMessage.success(service.getAllByCompanyName(name,status).stream().map(VacancyDetailDtoConverter::convert).collect(Collectors.toList()));
    }
    @GetMapping("/all/by/entry/name")
    public ResponseEntity getAllByEntryName(@RequestParam("name") String name, @RequestParam("status") VacancyStatus status){
        return ResponseMessage.success(service.getAllByEntryByName(name,status).stream().map(VacancyDetailDtoConverter::convert).collect(Collectors.toList()));
    }

    
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateVacancyStatus(
            @PathVariable("id") int id, 
            @RequestParam("status") VacancyStatus status) {
        try {
            // Call the service to update status
            Object updatedVacancy = service.updateVacancyStatus(id, status);

            // Return a success response
            return ResponseMessage.success(updatedVacancy);
        } catch (Exception e) {
            // Handle errors and return meaningful response
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Failed to update vacancy status: " + e.getMessage());
        }
    }

    @GetMapping("/home/status")
    public ResponseEntity getForHome(@RequestParam("jobNature")JobNature jobNature){
        return ResponseMessage.success(service.getByJobNature(jobNature).stream().map(VacancyDetailDtoConverter::convert).collect(Collectors.toList()));
    }

    @GetMapping("/home/category")
    public ResponseEntity getByCategory(@RequestParam("id")int categoryId){
        return ResponseMessage.success(service.getByCategory(categoryId).stream().map(VacancyDetailDtoConverter::convert).collect(Collectors.toList()));
    }
    @GetMapping("/home/category/jobnature")
    public ResponseEntity getByCategory(@RequestParam("id")int categoryId, @RequestParam("jobNature") JobNature jobNature){
        return ResponseMessage.success(service.getByCategoryAndJobNature(categoryId,jobNature).stream().map(VacancyDetailDtoConverter::convert).collect(Collectors.toList()));
    }



}
