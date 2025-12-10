package com.project.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class ComplaintMailService {

	@Autowired
	private JavaMailSender mailSender;
	
	public void sendMail(String to, String complaintId, String newStatus) {
		SimpleMailMessage message=new SimpleMailMessage();
		message.setTo(to);
		message.setSubject("Complaint Status Update"+complaintId);
		message.setText("Hello, \n\nYour Complaint with ID:"+complaintId+"has been updated.\n\nCurrent Status:"+newStatus+"\n\nThank you,\nSmart Grilivance System");
		
		mailSender.send(message);
		
	}
	
}
