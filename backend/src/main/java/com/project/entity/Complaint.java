package com.project.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Transient;

@Entity
public class Complaint {

	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private int id;
	private String subject;
	private String description;
	private String category;
	private String urgency;
	private String department;
	private String status;
	private String compid;
	private LocalDateTime submittedTime;
	private String feedback;
	private int rating;

	

	@ManyToOne
	@JoinColumn(name = "login_id", referencedColumnName = "id", nullable = true)
	private Login login;
	
	@Lob
	private byte[] complaintImage;
	
	@Transient
	private String image;
	
	@Lob
	private byte[] solvedImage;

	@Transient
	private String solvedImageBase64;
	

	public Complaint() {
		super();
	}

	public Complaint(int id, String subject, String description, String category, String urgency, String department,
			String status, String compid, LocalDateTime submittedTime, Login login, byte[] complaintImage, String image,
			byte[] solvedImage, String solvedImageBase64,String feedback,int rating) {
		super();
		this.id = id;
		this.subject = subject;
		this.description = description;
		this.category = category;
		this.urgency = urgency;
		this.department = department;
		this.status = status;
		this.compid = compid;
		this.submittedTime = submittedTime;
		this.login = login;
		this.complaintImage = complaintImage;
		this.image = image;
		this.solvedImage = solvedImage;
		this.solvedImageBase64 = solvedImageBase64;
		this.rating=rating;
		this.feedback=feedback;
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getSubject() {
		return subject;
	}

	public void setSubject(String subject) {
		this.subject = subject;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getCategory() {
		return category;
	}

	public void setCategory(String category) {
		this.category = category;
	}

	public String getUrgency() {
		return urgency;
	}

	public void setUrgency(String urgency) {
		this.urgency = urgency;
	}

	public String getDepartment() {
		return department;
	}

	public void setDepartment(String department) {
		this.department = department;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getCompid() {
		return compid;
	}

	public void setCompid(String compid) {
		this.compid = compid;
	}

	public LocalDateTime getSubmittedTime() {
		return submittedTime;
	}

	public void setSubmittedTime(LocalDateTime submittedTime) {
		this.submittedTime = submittedTime;
	}

	public Login getLogin() {
		return login;
	}

	public void setLogin(Login login) {
		this.login = login;
	}

	public byte[] getComplaintImage() {
		return complaintImage;
	}

	public void setComplaintImage(byte[] complaintImage) {
		this.complaintImage = complaintImage;
	}

	public String getImage() {
		return image;
	}

	public void setImage(String image) {
		this.image = image;
	}

	public byte[] getSolvedImage() {
		return solvedImage;
	}

	public void setSolvedImage(byte[] solvedImage) {
		this.solvedImage = solvedImage;
	}

	public String getSolvedImageBase64() {
		return solvedImageBase64;
	}

	public void setSolvedImageBase64(String solvedImageBase64) {
		this.solvedImageBase64 = solvedImageBase64;
	}

	public String getFeedback() {
		return feedback;
	}

	public void setFeedback(String feedback) {
		this.feedback = feedback;
	}

	public int getRating() {
		return rating;
	}

	public void setRating(int rating) {
		this.rating = rating;
	}
	
	
	
}
