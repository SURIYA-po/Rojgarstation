package com.nepaljob.backend.userdetail.controller;


import com.nepaljob.backend.utils.tools.DtoConvert;
import com.nepaljob.backend.utils.tools.ResponseMessage;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.nepaljob.backend.role.entity.PersonRole;
import com.nepaljob.backend.security1.securityutils.UserStatus;
import com.nepaljob.backend.userdetail.model.dto.UserDetailDto;
import com.nepaljob.backend.userdetail.service.UserDetailInterface;
import org.springframework.beans.factory.annotation.Autowired;
import com.nepaljob.backend.utils.tools.Constants;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class UserDetailController {


    @Autowired
    UserDetailInterface service;

    @PostMapping
//	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
    public ResponseEntity<?> registerUser(@RequestBody UserDetailDto dto) {
        return ResponseMessage.success(DtoConvert.convert(service.saveUser(dto)));
    }

    @PutMapping
	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
    public ResponseEntity<?> reRegisterUser(@RequestBody UserDetailDto dto) {
        return ResponseMessage.success(DtoConvert.convert(service.editUser(dto)));
    }

    @GetMapping("/change/status")
	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
    public ResponseEntity<?> changeStatus(@RequestParam("userId") int userId, @RequestParam("status") UserStatus status) {
        return ResponseMessage.success(DtoConvert.convert(service.changeStatus(userId, status)));
    }

    @GetMapping
	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
    public ResponseEntity<?> getAll() {
        return ResponseMessage.success(service.getAll().stream().map(DtoConvert::convert).collect(Collectors.toList()));
    }

    @GetMapping("/logged/detail")
	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
    public ResponseEntity<?> getByLoggedInUser() {
        return ResponseMessage.success(DtoConvert.convert(service.getByLoggedInUser()));
    }

    @GetMapping("/change/role")
	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
    public ResponseEntity<?> changeRole(@RequestParam("userId") int userId, @RequestParam("roleId") int roleId) {
        return ResponseMessage.success(DtoConvert.convert(service.changeRole(userId, roleId)));
    }

    @PostMapping("/change/password")
	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
    public ResponseEntity<?> changePassword(@RequestBody UserDetailDto dto) {
        return ResponseMessage.success(DtoConvert.convert(service.changePassword(dto)));
    }

    // New API: Get User Detail by Name
    @GetMapping("/search/name")
	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
    public ResponseEntity<?> getUserByName(@RequestParam("name") String name) {
        return ResponseMessage.success(
            DtoConvert.convert(service.getUserByName(name))
        );
    }

    // New API: Get User Detail by Phone Number
    @GetMapping("/search/phone")
	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
    public ResponseEntity<?> getUserByPhoneNumber(@RequestParam("phone") String phone) {
        return ResponseMessage.success(
            service.getUserByPhoneNumber(phone).stream().map(DtoConvert::convert).collect(Collectors.toList())
        );
    }
    
    
    @GetMapping("/role")
    @PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
    public ResponseEntity<?> getUsersByRole(@RequestParam("role") String role) {
    	 try {
    	        // Use Jackson ObjectMapper to convert the string to a PersonRole
    	        ObjectMapper objectMapper = new ObjectMapper();
    	        PersonRole roles = objectMapper.readValue(role, PersonRole.class);

    	        return ResponseMessage.success(
    	            service.getUsersByRole(roles).stream()
    	                .map(DtoConvert::convert)
    	                .collect(Collectors.toList())
    	        );
    	    } catch (IOException e) {
    	        return ResponseMessage.failure(e, role, null);
    	    }
}
}