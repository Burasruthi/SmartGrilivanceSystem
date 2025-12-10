package com.project.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.project.entity.Login;
import com.project.service.LoginService;

@RestController
@CrossOrigin("http://localhost:3000")
public class LoginController {

	@Autowired
	private LoginService lser;
	
	@PostMapping("/addSignup")
	public String addRegister(@RequestBody Login log) {
		return lser.addRegister(log);
	}
	
	@PostMapping("/addLogin")
	public String addLogin(@RequestBody Login log) {
		return lser.addLogin(log);
		
	}
	
}
