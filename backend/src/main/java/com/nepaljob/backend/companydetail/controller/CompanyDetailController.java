package com.nepaljob.backend.companydetail.controller;

import com.nepaljob.backend.companydetail.dtoconverter.CompanyDetailDtoConverter;
import com.nepaljob.backend.companydetail.model.dto.CompanyDetailDto;
import com.nepaljob.backend.companydetail.service.CompanyDetailInterface;
import com.nepaljob.backend.utils.tools.ResponseMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

@RestController
@RequestMapping("/company")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class CompanyDetailController {

    @Autowired
    CompanyDetailInterface service;


    @PostMapping
    public ResponseEntity saveCompanyDetail(@RequestBody CompanyDetailDto dto){
        return ResponseMessage.success(CompanyDetailDtoConverter.convert(service.saveCompanyDetail(dto)));
    }

    @PutMapping("/edit")
    public ResponseEntity editCompanyDetail(@RequestBody CompanyDetailDto dto){
        return ResponseMessage.success(CompanyDetailDtoConverter.convert(service.edit(dto)));
    }


    @GetMapping("/id")
    public ResponseEntity getById(@RequestParam("id") int companyId){
        return ResponseMessage.success(CompanyDetailDtoConverter.convert(service.getById(companyId)));
    }

    @GetMapping
    public ResponseEntity getAll(){
        return ResponseMessage.success(service.getAll().stream().map(CompanyDetailDtoConverter::convert).collect(Collectors.toList()));

    }

    @GetMapping("/by/name")
    public ResponseEntity findByName(@RequestParam("name") String name){
        return ResponseMessage.success(service.findByName(name).stream().map(CompanyDetailDtoConverter::convert).collect(Collectors.toList()));
    }

    @GetMapping("/delete")
    public ResponseEntity deleteById(@RequestParam("id") int id){
        service.deleteById(id);
        return ResponseMessage.success();
    }
}
