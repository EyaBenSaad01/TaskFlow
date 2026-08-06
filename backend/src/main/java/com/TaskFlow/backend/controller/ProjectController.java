package com.TaskFlow.backend.controller;

import com.TaskFlow.backend.entity.Project;
import com.TaskFlow.backend.repository.ProjectRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:4200")
public class ProjectController {


    private final ProjectRepository projectRepository;


    public ProjectController(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }



    @GetMapping
    public List<Project> getProjects() {
        return projectRepository.findAll();
    }



    @GetMapping("/{id}")
    public Project getProject(@PathVariable Long id) {

        return projectRepository.findById(id)
                .orElseThrow();
    }



    @PostMapping
    public Project createProject(
            @RequestBody Project project
    ) {

        return projectRepository.save(project);

    }



    @PutMapping("/{id}")
    public Project updateProject(
            @PathVariable Long id,
            @RequestBody Project project
    ) {

        project.setId(id);

        return projectRepository.save(project);

    }



    @DeleteMapping("/{id}")
    public void deleteProject(
            @PathVariable Long id
    ) {

        projectRepository.deleteById(id);

    }

}