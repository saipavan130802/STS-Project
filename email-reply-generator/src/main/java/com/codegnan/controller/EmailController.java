package com.codegnan.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.codegnan.entity.EmailRequest;
import com.codegnan.service.EmailService;

@RestController
@CrossOrigin(origins="*")
@RequestMapping("/api/email")
public class EmailController {
	
	public EmailController(EmailService service) {
		super();
		this.service = service;
	}
	private  EmailService service;
	@PostMapping("/generate")
	public String generateEmail(@RequestBody EmailRequest req){
		String resp=service.generateReply(req);
		return resp;
	}
}
