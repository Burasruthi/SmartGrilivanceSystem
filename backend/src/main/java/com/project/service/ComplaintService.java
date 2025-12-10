package com.project.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.project.entity.Complaint;
import com.project.entity.Login;
import com.project.repository.ComplaintRepository;
import com.project.repository.LoginRepository;

@Service
public class ComplaintService {
	
	@Autowired
	private ComplaintRepository crepo;
	
	@Autowired
	private LoginRepository  loginRepo;
	
	@Autowired
	private ComplaintMailService mailService;

	public void addComplaint( MultipartFile file,
			 String subject,
			 String description,
			String category, String urgency, String compid, String email) throws IOException {
		Complaint c=new Complaint();
				c.setSubject(subject);
				c.setDescription(description);
				c.setCategory(category);
				c.setUrgency(urgency);
				c.setCompid(compid);
				c.setSubmittedTime(LocalDateTime.now());
				
				
				if(email != null && !email.isEmpty()) {
			        Login login = loginRepo.findByEmail(email);
			        if(login != null) {
			            c.setLogin(login);  
			        }
			    }
				c.setComplaintImage(file.getBytes());
		crepo.save(c);
	}
	
	public List<Complaint> getComplaint() {
    List<Complaint> complaint = crepo.findAll();

    for (Complaint c : complaint) {

        // Complaint Image
        if (c.getComplaintImage() != null) {
            String base64Complaint = Base64.getEncoder().encodeToString(c.getComplaintImage());
            c.setImage("data:image/jpeg;base64," + base64Complaint);
        }

        // Solved Image
        if (c.getSolvedImage() != null) {
            String base64Solved = Base64.getEncoder().encodeToString(c.getSolvedImage());
            c.setSolvedImageBase64("data:image/jpeg;base64," + base64Solved);
        }

        System.out.println(c.getCategory() + c.getDescription());
    }

    return complaint;
}



	public Complaint getComplaintById(int id) {
		Complaint c= crepo.findById(id).get();
		if(c.getComplaintImage()!=null) {
			String base64=Base64.getEncoder().encodeToString(c.getComplaintImage());
			c.setImage("data:image/jpeg;base64,"+base64);
		}
		return c;
		
	}

	public String updateStatus(String status, int id) {
		Complaint c=crepo.findById(id).get();
		c.setStatus(status);
		crepo.save(c);
		
		
		 if (c.getLogin() != null) {
		        mailService.sendMail(c.getLogin().getEmail(),c.getCompid(),c.getStatus());
		        System.out.println("email send");
		    }
		
		return "success";
		
	}
	public String updateComplaint(String department, int id) {
		Complaint c=crepo.findById(id).get();
		c.setDepartment(department);
		crepo.save(c);
		return "success";
		
	}
	public List<Complaint> getByDepartment(String department) {
	    List<Complaint> complaints = crepo.findByDepartmentIgnoreCase(department);

	    for (Complaint c : complaints) {
	        if (c.getComplaintImage() != null) {
	            String base64 = Base64.getEncoder().encodeToString(c.getComplaintImage());
	            c.setImage("data:image/jpeg;base64," + base64);
	        }
	     // Solved Image
	        if (c.getSolvedImage() != null) {
	            String base64Solved = Base64.getEncoder().encodeToString(c.getSolvedImage());
	            c.setSolvedImageBase64("data:image/jpeg;base64," + base64Solved);
	        }

	    }
	    

	    return complaints;
	}

	public Complaint getCompId(String compid) {
	    Complaint comp = crepo.findByCompid(compid);
		if(comp!=null) {
			System.out.println("complaint id"+compid+comp.getDepartment()+comp.getCategory());
			
		}
		System.out.println("complaint id is "+compid);
		return comp;
	}

	public String uploadSolvedImage(MultipartFile file,int id) throws IOException {
		Complaint com=crepo.findById(id).orElse(null);
		com.setSolvedImage(file.getBytes());
		crepo.save(com);
		return "Solved Image Uploaded Successfully!";
	}

	public String feedback(String compid, int rating, String feedback) {
        Complaint comp = crepo.findByCompid(compid);
        if (comp != null) {
            comp.setRating(rating);
            comp.setFeedback(feedback);
            crepo.save(comp);               
            return "success";
        }
        return "failed";
    }
}
