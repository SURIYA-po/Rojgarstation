package com.nepaljob.backend.email.model;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmailDto {

    private int pdfId;

    private String subject;

    private String emailTo;

    private String message;

    private PdfType pdfType;
}
