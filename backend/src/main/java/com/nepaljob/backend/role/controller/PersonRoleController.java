package com.nepaljob.backend.role.controller;


import com.nepaljob.backend.utils.tools.Constants;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.http.ResponseEntity;
import com.nepaljob.backend.utils.tools.DtoConvert;
import com.nepaljob.backend.role.entity.PersonRole;
import com.nepaljob.backend.role.service.PersonRoleService;
import com.nepaljob.backend.utils.tools.ResponseMessage;
import org.springframework.beans.factory.annotation.Autowired;


import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/person/role")
public class PersonRoleController {

	@Autowired
	private PersonRoleService personRoleService;

	@GetMapping
	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
	public ResponseEntity getAll() {
		List<PersonRole> list = personRoleService.getAll();
	//	list.remove((list.size()-1));
		return ResponseMessage.success(
				list.stream().map(DtoConvert::convert).collect(Collectors.toList()));
	}

	@GetMapping("/{id}")
	@PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
	public ResponseEntity updateStatus(@PathVariable("id") int id){
		return ResponseMessage.success(DtoConvert.convert(personRoleService.updateStatus(id)));
	}


}
