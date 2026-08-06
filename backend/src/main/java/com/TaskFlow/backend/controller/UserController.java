package com.TaskFlow.backend.controller;

import com.TaskFlow.backend.entity.User;
import com.TaskFlow.backend.repository.UserRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {


    private final UserRepository userRepository;


    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }



    @GetMapping
    public List<User> getUsers() {
        return userRepository.findAll();
    }



    @PostMapping
    public User createUser(
            @RequestBody User user
    ) {

        return userRepository.save(user);

    }



    @GetMapping("/{id}")
    public User getUser(
            @PathVariable Long id
    ) {

        return userRepository.findById(id)
                .orElseThrow();

    }
    @PutMapping("/{id}")
public User updateUser(
        @PathVariable Long id,
        @RequestBody User user
) {

    user.setId(id);

    return userRepository.save(user);

}
}