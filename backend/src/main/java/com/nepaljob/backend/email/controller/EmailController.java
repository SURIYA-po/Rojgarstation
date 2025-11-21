package com.nepaljob.backend.email.controller;

import com.nepaljob.backend.email.model.EmailDto;
import com.nepaljob.backend.email.service.EmailInterface;
import com.nepaljob.backend.utils.tools.ResponseMessage;
import com.itextpdf.text.DocumentException;
import org.springframework.beans.factory.annotation.Autowired;
import com.nepaljob.backend.utils.tools.Constants;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.mail.MessagingException;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.IOException;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/email")
public class EmailController {


    @Autowired
    EmailInterface service;


    @PostMapping
    @PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
	public ResponseEntity sendEmail(@RequestBody EmailDto dto, HttpServletRequest request, HttpServletResponse response) throws IOException, MessagingException, DocumentException {
        service.sendEmail(dto,request,response);
        return ResponseMessage.success(true, "Email Sent Successfully");
    }
}
