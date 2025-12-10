package com.project.controller;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.project.entity.Complaint;
import com.project.service.ComplaintService;

@RestController
@CrossOrigin("http://localhost:3000")
public class ComplaintController {

	@Autowired
	private ComplaintService cser;
	
	@PostMapping("/addComplaint")
	public String addComplaint(@RequestParam MultipartFile file,
			@RequestParam String subject,
			@RequestParam String description,
			@RequestParam String category,
			@RequestParam String urgency,
			@RequestParam String compid,
			@RequestParam(value = "email", required = false) String email) throws IOException {
		cser.addComplaint(file, subject, description, category, urgency, compid, email);
		return "success";
	}
	
	@GetMapping("/getComplaints")
	public List<Complaint> getComplaint(){
		return cser.getComplaint();
	}
	
	@GetMapping("/getComplaints/{id}")
	public Complaint getComplaints(@PathVariable int id) {
		return cser.getComplaintById(id);
	}
	
	@PutMapping("/updateComplaint/{id}")
	public String updateComplaint(@RequestParam String department, @PathVariable int id) {
		return cser.updateComplaint(department, id);
	}
	
	@PutMapping("/updateStatus/{id}")
	public String updatestatus(@RequestParam String status, @PathVariable int id) {
		return cser.updateStatus(status, id);
	}
	
	@GetMapping("/getComplaint")
	public List<Complaint> getByDepartment(@RequestParam("department") String department) {
	    return cser.getByDepartment(department);
	}
	
	@GetMapping("/trackcomplaint/{compid}")
	public Complaint getCompId(@PathVariable String compid) {
		return cser.getCompId(compid);
	}
	
	@PostMapping("/uploadSolvedImage/{id}")
	public String uploadSolvedImage(
	        @PathVariable int id,
	        @RequestParam("file") MultipartFile file) throws IOException {

	   return cser.uploadSolvedImage(file,id);
	   
	}
	
	@PostMapping("/feedback")
	public String feedback(@RequestBody Complaint req) {
	    return cser.feedback(req.getCompid(), req.getRating(), req.getFeedback());
	}

}
