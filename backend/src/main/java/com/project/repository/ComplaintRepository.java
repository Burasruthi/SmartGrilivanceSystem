package com.project.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.entity.Complaint;

public interface ComplaintRepository extends JpaRepository<Complaint, Integer> {

	 List<Complaint> findByDepartment(String department);

	 List<Complaint> findByDepartmentIgnoreCase(String department);

	 Complaint findByCompid(String compid);



}
