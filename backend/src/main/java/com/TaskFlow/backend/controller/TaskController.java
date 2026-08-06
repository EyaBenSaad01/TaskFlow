package com.TaskFlow.backend.controller;

import com.TaskFlow.backend.entity.Task;
import com.TaskFlow.backend.repository.TaskRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:4200")
public class TaskController {


    private final TaskRepository taskRepository;


    public TaskController(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }



    @GetMapping
    public List<Task> getTasks() {

        return taskRepository.findAll();

    }



    @GetMapping("/{id}")
    public Task getTask(
            @PathVariable Long id
    ) {

        return taskRepository.findById(id)
                .orElseThrow();

    }



    @PostMapping
    public Task createTask(
            @RequestBody Task task
    ) {

        return taskRepository.save(task);

    }



    @PutMapping("/{id}")
    public Task updateTask(
            @PathVariable Long id,
            @RequestBody Task task
    ) {

        task.setId(id);

        return taskRepository.save(task);

    }



    @DeleteMapping("/{id}")
    public void deleteTask(
            @PathVariable Long id
    ) {

        taskRepository.deleteById(id);

    }

}