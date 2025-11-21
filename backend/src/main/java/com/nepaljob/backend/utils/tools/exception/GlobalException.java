package com.nepaljob.backend.utils.tools.exception;

import com.nepaljob.backend.utils.tools.ResponseMessage;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalException {



    @ExceptionHandler(SendErrorMessageCustom.class)
	public ResponseEntity customErrorMessage(SendErrorMessageCustom exception){
        return ResponseMessage.generate("Bad Request",exception.getMessage(),HttpStatus.BAD_REQUEST);
    }

//    @ExceptionHandler(Exception.class)
//    @PreAuthorize("hasAnyRole(" + Constants.ALL_USER_ACCESS + ")")
//	public ResponseEntity saveErrorLog(Exception exception){
//        return ResponseMessage.generate("Bad Request",exception.getMessage(),HttpStatus.BAD_REQUEST);
//    }
}