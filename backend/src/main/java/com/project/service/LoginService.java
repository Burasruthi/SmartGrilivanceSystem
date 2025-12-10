package com.project.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import com.project.entity.Login;
import com.project.repository.LoginRepository;

@Service
public class LoginService {

	@Autowired
	private LoginRepository lrepo;
	
	
	public String addRegister( Login log) {
		Login username=lrepo.findByUsername(log.getUsername());
		if(username!=null) {
			return "user already exists";
		}
		else {
			lrepo.save(log);
			return "register";
		}
	}


	public String addLogin( Login log) {
		Login username=lrepo.findByUsername(log.getUsername());
		if(username!=null) {
			 if (username.getPassword().equals(log.getPassword())) {
		            return "success"; 
		        } else {
		            return "invalid"; 
		        }
		    } else {
		        return "register"; 
		    }
	}

	
}
