package com.project.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.entity.Login;

public interface LoginRepository extends JpaRepository<Login, Integer>{

	Login findByUsername(String username);

	Login findByEmail(String email);

}
