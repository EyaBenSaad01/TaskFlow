package com.TaskFlow.backend.repository;

import com.TaskFlow.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

}