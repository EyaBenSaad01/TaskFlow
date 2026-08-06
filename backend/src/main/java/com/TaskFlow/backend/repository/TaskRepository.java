package com.TaskFlow.backend.repository;

import com.TaskFlow.backend.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {

}